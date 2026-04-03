import bcrypt from "bcrypt";

export const checkPassword = async (password: any, hash: any) => {
    return bcrypt.compareSync(password, hash);
}

export default checkPassword;