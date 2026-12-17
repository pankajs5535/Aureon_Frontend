import AdminPanel from "./AdminPanel";
import UserPanel from "./UserPanel";
import GuestPanel from "./GuestPanel";

function ConditionalRenderingFifth() {

    const role = "";

    switch (role) {

        case "Admin":
            return <AdminPanel />;

        case "User":
            return <UserPanel />;

        default:
            return <GuestPanel />;
    }
}

export default ConditionalRenderingFifth;