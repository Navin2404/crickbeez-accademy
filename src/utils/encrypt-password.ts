import bcrypt from 'bcryptjs';

export const hasPassword = async (password:string) => {
    return await bcrypt.hash(password, 10);
}