import {Card} from "@/components/ui/card";
import styles from "./taskSideBar.module.css";
import {UserProfile} from "../userProfile/userProfile.jsx";
import {CreateTaskForm} from "../createTaskForm/createTaskForm.jsx";
import { Logout } from "../logout/logout";
export function TaskSideBar(){
   return (
    <section className={`fixed right-4 top-4 ${styles.sidebarHeight}`}>
        <Card className="flex flex-col h-full w-full p-6 justify-between">
            <UserProfile/>
            <CreateTaskForm/>
            <Logout/>
        </Card>
    </section>
   );
}