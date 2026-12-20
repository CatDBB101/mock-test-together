const userRole = ["host", "join"] as const;
type TUserRole = (typeof userRole)[number];
export default TUserRole;
