import IServerState from "./interfaces/socket/serverState.socket.interface";

export const serverState: IServerState = {
  status: "hold",
  users: [],
  test: [],
};

export function setServerStatus<K extends keyof IServerState>(
  key: K,
  value: IServerState[K],
): IServerState {
  serverState[key] = value;
  return serverState;
}
