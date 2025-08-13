const path = require("path");
const UserModel = require("../models/userModel");
const userService = require("../services/userService");
const {
  getInspectionsWithPlacesAndAddress,
} = require("../services/inspectionService");
const { getUserInspectionIds } = require("../services/inspectionService");

const UserController = {
  async getAllUser(req, res) {
    try {
      const user = await UserModel.getAllUser();
      return res.status(200).json(user);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar usuários!" });
    }
  },

  async getUserById(req, res) {
    try {
      const user = await UserModel.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado!" });
      }
      return res.status(200).json(user);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter o usuário!" });
    }
  },

  async getUserByEmail(req, res) {
    try {
      const email = req.body;
      const user = await UserModel.getUserByEmail(email);
      if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado!" });
      }
      req.session.user = {
        id: user.id_app_user,
        name: user.name_app_user,
        surname: user.surname_app_user,
        email: user.email_app_user,
        isAdmin: user.admin_app_user,
      };
      if (user.password_app_user == null) {
        return res.render("createPassword", {
          email: user.email_app_user,
          id: user.id_app_user,
          errorMessage: null,
        });
      }
      return res.render("login", {
        email: user.email_app_user,
        id: user.id_app_user,
        errorMessage: null,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao obter o usuário!" });
    }
  },

  async createUser(req, res) {
    let data = {
      name: req.body.name,
      surname: req.body.surname,
      email: req.body.email,
      admin: req.body.switch || false,
    };
    try {
      data = await userService.prepareUserData(data);
      const updatedUser = await UserModel.createUser(data);

      return res.redirect("/users");
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar o usuário!" });
    }
  },

  async createPassword(req, res) {
    try {
      const { password, confirmPassword } = req.body;
      const id = req.session.user?.id;
      const email = req.session.user?.email;

      const validation = await userService.validatePasswordMatch(
        password,
        confirmPassword
      );
      if (!validation.valid) {
        errorMessage = validation.error;
        return res.render("createPassword", {
          errorMessage,
          email,
          id,
        });
      } else {
        const updatedUser = await UserModel.createPassword(password, id);
        return res.render("login", {
          email: updatedUser.email_app_user,
          id,
        });
      }
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao criar a senha do usuário!" });
    }
  },

  async verifyUserCredentials(req, res) {
    try {
      const { email, password } = req.body;
      const user = await UserModel.verifyUserCredentials(email, password);

      if (!user) {
        return res.render("login", {
          error: "Usuário ou senha inválidos!",
          email,
        });
      }

      req.session.user = {
        id: user.id_app_user,
        name: user.name_app_user,
        surname: user.surname_app_user,
        email: user.email_app_user,
        isAdmin: user.admin_app_user,
      };

      if (user.admin_app_user) {
        const user = req.session.user || null;

        res.render(path.join(__dirname, "../views/layout/main"), {
          pageTitle: "Painel Administrativo",
          content: path.join(__dirname, "../views/pages/adminPanel"),
          user,
          id: user?.id || null,
          email: user?.email || null,
        });
      } else {
        const user = req.session.user;
        let inspections = await getInspectionsWithPlacesAndAddress();

        if (!user.isAdmin) {
          const userInspectionIds = await getUserInspectionIds(user.id);
          const uniqueInspectionIds = [
            ...new Set(userInspectionIds.map(String)),
          ];
          inspections = inspections.filter((inspection) =>
            uniqueInspectionIds.includes(String(inspection.id_inspection))
          );
        }

        res.render(path.join(__dirname, "../views/layout/main"), {
          pageTitle: "Inspeções",
          content: path.join(__dirname, "../views/pages/inspectionsList"),
          user,
          id: user.id,
          email: user.email,
          inspections,
        });
      }
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ error: "Erro ao verificar as credenciais do usuário!" });
    }
  },

  async updateUser(req, res) {
    try {
      const updatedUser = await UserModel.updateUser(req.params.id, req.body);
      return res.status(201).json(updatedUser);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao editar o usuário!" });
    }
  },

  async deleteUserById(req, res) {
    try {
      const user = await UserModel.deleteUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado!" });
      }
      return res.status(200).json({ message: "Usuário deletado com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar o usuário!" });
    }
  },
};

module.exports = UserController;
