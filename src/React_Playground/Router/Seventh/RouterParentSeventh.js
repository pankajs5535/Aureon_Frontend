import { BrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";

export default function RouterParentSeventh() {
  return <BrowserRouter><ProtectedRoutes /></BrowserRouter>;
}
