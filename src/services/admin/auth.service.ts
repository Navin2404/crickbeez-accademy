
import bcrypt from 'bcryptjs';
import { AdminInput, AdminSignInInput } from '../../models/auth';
import generateToken from '../../utils/token.utils';
import HttpException from '../../models/http-exception.model';


export const signOutAdmin = async (input:AdminInput) => {
    const user_id  = input.user_id; 
    
    if (!user_id) {
      throw new HttpException(422, { errors: { user_id: ["can't be blank"] } });
    }

      const isHave = await prisma.$queryRaw<Array<AdminInput>>`SELECT * from admin where user_id = ${user_id}`

      if(isHave === undefined || isHave.length == 0){

        throw new HttpException(403, { errors: { user_id: ["not found"] } });

      } else {

        const is_loggedIn = 0;
        const updateUser = await prisma.admin_user.update({
          where: {
            id: Number(user_id),
          },
          data: {
            is_logged_in: Boolean(is_loggedIn),
          },
        });
      
        return {
          ...updateUser
        };
    }
}