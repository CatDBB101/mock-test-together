import TLang from "@/types/lang.type";
import ITest from "./test.interface";

export default interface IHostFormData {
  name: string;
  testQuantity: number;
  choiceQuantity: number;
  lang: TLang;
  testCode: string;
  test: ITest[];
}
