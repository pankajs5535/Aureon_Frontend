import { BrowserRouter } from "react-router-dom";
import NestedRoutes from "./NestedRoutes";

export default function RouterParentFifth() {
  return <BrowserRouter><NestedRoutes /></BrowserRouter>;
}
