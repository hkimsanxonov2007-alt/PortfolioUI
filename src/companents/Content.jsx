import { Outlet } from "react-router-dom";

function Content() {
  return (
    <div className="h-auto">
      <Outlet />
    </div>
  );
}
export default Content;
