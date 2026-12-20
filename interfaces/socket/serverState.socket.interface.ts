import TServerStatus from "@/types/serverStatus.type";
import IUserState from "./userState.socket.interface";
import ITest from "../test.interface";

export default interface IServerState {
  status: TServerStatus;
  users: IUserState[];
  test: ITest[];
}
