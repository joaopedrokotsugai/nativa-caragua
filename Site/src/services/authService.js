
import { supabase } from "../lib/supabaseClient";

// Validar nome de usuário
export function validarUsername(username) {
  const usernameLimpo = username.trim().toLowerCase();

  if (!usernameLimpo) {
    throw new Error("O nome de usuário não pode ficar vazio.");
  }

  if (usernameLimpo.length < 3 || usernameLimpo.length > 30) {
    throw new Error("O nome de usuário deve ter entre 3 e 30 caracteres.");
  }

  if (!/^[a-z0-9._]+$/.test(usernameLimpo)) {
    throw new Error(
      "Utilize apenas letras, números, pontos e sublinhados."
    );
  }

  if (usernameLimpo.startsWith(".") || usernameLimpo.endsWith(".")) {
    throw new Error(
      "O nome de usuário não pode começar ou terminar com ponto."
    );
  }

  return usernameLimpo;
}

// Verificar disponibilidade do nome de usuário
export async function verificarUsernameDisponivel(username) {
  const usernameLimpo = validarUsername(username);

  const { data, error } = await supabase.rpc("username_disponivel", {
    p_username: usernameLimpo,
  });

  if (error) throw error;

  return data;
}

// Atualizar nome de usuário
export async function atualizarUsernameUsuario(username) {
  const usernameLimpo = validarUsername(username);

  const { data: { user }, error: erroAuth } =
    await supabase.auth.getUser();

  if (erroAuth) throw erroAuth;

  if (!user) {
    throw new Error(
      "Você precisa estar logado para alterar seu nome de usuário."
    );
  }

  const { error } = await supabase
    .from("usuarios")
    .update({ username: usernameLimpo })
    .eq("id", user.id);

  if (error) {
    // Código PostgreSQL para violação de restrição única.
    if (error.code === "23505") {
      throw new Error("Esse nome de usuário já está sendo utilizado.");
    }

    throw error;
  }

  return usernameLimpo;
}

// Cadastro
export async function cadastrarUsuario(nome, email, senha) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password: senha,
    options: {
      data: {
        nome: nome,
      },
      emailRedirectTo: window.location.origin,
    },
  });

  if (error) throw error;

  return data;
}

// Login tradicional
export async function loginUsuario(email, senha) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: senha,
  });

  if (error) throw error;

  return data;
}

// Login com Google
export async function loginGoogle(destino = "/perfil") {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/login?returnTo=${encodeURIComponent(destino)}`,
    },
  });

  if (error) throw error;

  return data;
}

// Atualizar nome do usuário
export async function atualizarNomeUsuario(nome) {
  const nomeLimpo = nome.trim();

  if (!nomeLimpo) {
    throw new Error("O nome não pode ficar vazio.");
  }

  if (nomeLimpo.length > 100) {
    throw new Error("O nome deve ter no máximo 100 caracteres.");
  }

  const { data: { user }, error: erroAuth } =
    await supabase.auth.getUser();

  if (erroAuth) throw erroAuth;

  if (!user) {
    throw new Error("Você precisa estar logado para alterar seu nome.");
  }

  const { error } = await supabase
    .from("usuarios")
    .update({ nome: nomeLimpo })
    .eq("id", user.id);

  if (error) throw error;

  return nomeLimpo;
}

// Atualizar foto de perfil
export async function atualizarFotoPerfil(arquivo) {
  if (!arquivo) {
    throw new Error("Selecione uma imagem.");
  }

  const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!tiposPermitidos.includes(arquivo.type)) {
    throw new Error("Formato inválido. Utilize JPG, PNG ou WEBP.");
  }

  const tamanhoMaximo = 5 * 1024 * 1024;

  if (arquivo.size > tamanhoMaximo) {
    throw new Error("A imagem deve ter no máximo 5 MB.");
  }

  const { data: { user }, error: erroAuth } =
    await supabase.auth.getUser();

  if (erroAuth) throw erroAuth;

  if (!user) {
    throw new Error("Você precisa estar logado para alterar sua foto.");
  }

  const caminho = `${user.id}/avatar`;

  const { error: erroUpload } = await supabase.storage
    .from("avatars")
    .upload(caminho, arquivo, {
      upsert: true,
      contentType: arquivo.type,
      cacheControl: "0",
    });

  if (erroUpload) throw erroUpload;

  const { data } = supabase.storage
    .from("avatars")
    .getPublicUrl(caminho);

  const avatarUrl = `${data.publicUrl}?t=${Date.now()}`;

  const { error: erroBanco } = await supabase
    .from("usuarios")
    .update({ avatar_url: avatarUrl })
    .eq("id", user.id);

  if (erroBanco) throw erroBanco;

  return avatarUrl;
}

// Logout
export async function logoutUsuario() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

// Verificar usuário logado
export async function obterUsuario() {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  return data.user;
}


// Excluir conta do usuário
export async function excluirContaUsuario() {
  const { data, error } = await supabase.functions.invoke(
    "excluir-conta"
  );

  if (error) {
    let mensagem = error.message;

    // Tenta recuperar a mensagem enviada pelo servidor.
    try {
      const detalhe = await error.context?.json();

      if (detalhe?.error) {
        mensagem = detalhe.error;
      }
    } catch {
      // Mantém a mensagem original.
    }

    throw new Error(mensagem);
  }

  if (data?.success !== true) {
    throw new Error(
      data?.error || "Não foi possível excluir sua conta."
    );
  }

  // Limpa a sessão armazenada neste navegador.
  const { error: erroLogout } = await supabase.auth.signOut({
    scope: "local",
  });

  if (erroLogout) {
    console.warn(
      "Não foi possível limpar a sessão local:",
      erroLogout
    );
  }

  return data;
}
