import {Button} from "../ui/button.jsx";
import {LogOut} from "lucide-react";
export function Logout(){
    return <div className="flex justify-end">
        <Button variant="outline " size = "icon">
            <Logout className="h-4 w-4"/>
        </Button>
    </div>
}