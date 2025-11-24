import bcrypt from 'bcrypt';

const users: any[] = [];

export class AuthService {
  async register(email: string, password: string, adminToken: string = "") {
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      throw new Error("Usuário já existe");
    }

    // Validate admin token - only "Murillo" allows admin access
    const isAdmin = adminToken === "Murillo";
    if (adminToken && !isAdmin) {
      throw new Error("Token de vendedora inválido");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      isAdmin,
    };
    
    users.push(user);
    return user;
  }

  async login(email: string, password: string) {
    const user = users.find(u => u.email === email);
    
    if (!user) {
      throw new Error('User not found');
    }

    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      throw new Error('Invalid password');
    }

    return user;
  }

  async getUserById(id: string) {
    return users.find(u => u.id === id);
  }

  async loginWithGoogle(email: string) {
    let user = users.find(u => u.email === email);
    
    if (!user) {
      user = {
        id: Date.now().toString(),
        email,
        password: '', // OAuth users don't have passwords
        isAdmin: false,
      };
      users.push(user);
    }

    return user;
  }
}

export const authService = new AuthService();
