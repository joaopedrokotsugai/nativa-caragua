
import { createClient, SupabaseClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function resposta(
  dados: Record<string, unknown>,
  status = 200
) {
  return new Response(JSON.stringify(dados), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

// Percorre as pastas do Storage e encontra todos os arquivos.
async function listarArquivos(
  admin: SupabaseClient,
  bucket: string,
  pasta = ""
): Promise<string[]> {
  const arquivos: string[] = [];
  const limite = 1000;

  for (let offset = 0; ; offset += limite) {
    const { data, error } = await admin.storage
      .from(bucket)
      .list(pasta, {
        limit: limite,
        offset,
      });

    if (error) throw error;
    if (!data || data.length === 0) break;

    for (const item of data) {
      const caminho = pasta
        ? `${pasta}/${item.name}`
        : item.name;

      // Pastas do Storage não possuem id.
      if (item.id === null) {
        const arquivosInternos = await listarArquivos(
          admin,
          bucket,
          caminho
        );

        arquivos.push(...arquivosInternos);
      } else {
        arquivos.push(caminho);
      }
    }

    if (data.length < limite) break;
  }

  return arquivos;
}

// Remove os arquivos encontrados.
async function excluirArquivos(
  admin: SupabaseClient,
  bucket: string,
  pasta: string
) {
  const arquivos = await listarArquivos(
    admin,
    bucket,
    pasta
  );

  if (arquivos.length === 0) return;

  const tamanhoLote = 1000;

  for (
    let i = 0;
    i < arquivos.length;
    i += tamanhoLote
  ) {
    const lote = arquivos.slice(i, i + tamanhoLote);

    const { error } = await admin.storage
      .from(bucket)
      .remove(lote);

    if (error) throw error;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  if (req.method !== "POST") {
    return resposta(
      { error: "Método não permitido." },
      405
    );
  }

  try {
    // Obtém o token enviado pelo usuário.
    const authorization = req.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return resposta(
        { error: "Sessão não encontrada." },
        401
      );
    }

    const token = authorization.replace("Bearer ", "");

    const supabaseUrl = Deno.env.get("SUPABASE_URL");

    // A chave administrativa fica somente no servidor.
    let chaveSecreta = Deno.env.get(
      "SUPABASE_SERVICE_ROLE_KEY"
    );

    const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");

    if (secretKeys) {
      try {
        const chaves = JSON.parse(secretKeys);
        chaveSecreta = chaves.default || chaveSecreta;
      } catch {
        throw new Error(
          "Não foi possível interpretar as chaves secretas."
        );
      }
    }

    if (!supabaseUrl || !chaveSecreta) {
      throw new Error(
        "Configuração administrativa do Supabase não encontrada."
      );
    }

    // Cliente administrativo. Nunca coloque essa chave no frontend.
    const admin = createClient(
      supabaseUrl,
      chaveSecreta,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Confirma a identidade do usuário pelo token recebido.
    const {
      data: { user },
      error: erroUsuario,
    } = await admin.auth.getUser(token);

    if (erroUsuario || !user) {
      return resposta(
        { error: "Sessão inválida ou expirada." },
        401
      );
    }

    const userId = user.id;

    // 1. Remove a foto de perfil.
    await excluirArquivos(
      admin,
      "avatars",
      userId
    );

    // 2. Remove imagens das denúncias.
    await excluirArquivos(
      admin,
      "denuncias",
      userId
    );

    // 3. Remove as doações associadas ao usuário.
    const { error: erroDoacoes } = await admin
      .from("doacoes")
      .delete()
      .eq("id_usuario", userId);

    if (erroDoacoes) throw erroDoacoes;

    // 4. Remove as denúncias associadas ao usuário.
    const { error: erroDenuncias } = await admin
      .from("denuncias")
      .delete()
      .eq("id_usuario", userId);

    if (erroDenuncias) throw erroDenuncias;

    // 5. Remove as participações em campanhas.
    const { error: erroParticipacoes } = await admin
      .from("participacoes")
      .delete()
      .eq("id_usuario", userId);

    if (erroParticipacoes) throw erroParticipacoes;

    // 6. Remove o perfil da tabela usuarios.
    const { error: erroPerfil } = await admin
      .from("usuarios")
      .delete()
      .eq("id", userId);

    if (erroPerfil) throw erroPerfil;

    // 7. Remove a conta de autenticação.
    const { error: erroAuth } =
      await admin.auth.admin.deleteUser(userId);

    if (erroAuth) throw erroAuth;

    return resposta({
      success: true,
      message: "Conta excluída com sucesso.",
    });
  } catch (error) {
    console.error("Erro ao excluir conta:", error);

    return resposta(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Não foi possível excluir a conta.",
      },
      500
    );
  }
});
