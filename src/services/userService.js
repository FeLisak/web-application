const fetch = require("node-fetch");
const userModel = require("../models/userModel");
const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

async function getUsers() {
  const apiRes = await fetch(`${API_BASE_URL}/api/v1/users/`);
  if (!apiRes.ok) throw new Error("Erro ao buscar usuários!");
  return apiRes.json();
}

async function validatePasswordMatch(password, confirmPassword) {
  if (!password || !confirmPassword) {
    return { valid: false, error: "Senha e confirmação são obrigatórias!" };
  }
  if (password !== confirmPassword) {
    return { valid: false, error: "As senhas não coincidem!" };
  }
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  if (!passwordRegex.test(password)) {
    return {
      valid: false,
      error: "A senha deve conter ao menos 6 caracteres, números e letras",
    };
  }
  return { valid: true, error: null };
}

async function prepareUserData(data) {
  if (!data.name || !data.surname || !data.email) {
    throw new Error("Nome, e-mail e senha são obrigatórios.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error("E-mail inválido.");
  }

  const existingUser = await userModel.getUserByEmail(data.email);
  if (existingUser) {
    console.log("E-mail já cadastrado.");
  }

  if (data.admin === "on" || data.admin === "true") {
    data.admin = true;
  } else {
    data.admin = false;
  }

  data.email = data.email.toLowerCase().trim();
  data.name = data.name.trim();
  data.surname = data.surname.trim();

  return data;
}

module.exports = {
  getUsers,
  validatePasswordMatch,
  prepareUserData,
};
