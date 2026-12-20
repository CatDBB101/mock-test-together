import TUserRole from "@/types/userRole.type";

export default interface IUserState {
  uuid: string;
  socketIds: string[];
  username: string;
  role: TUserRole;
}
