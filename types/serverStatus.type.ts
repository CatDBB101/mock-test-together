const serverStatus = ["hold", "wait-lobby", "in-test"] as const;
type TServerStatus = (typeof serverStatus)[number];
export default TServerStatus;
