import * as React from "react";

import { Card,
     CardContent,
     CardDescription, 
    CardFooter, CardHeader,
     CardTitle } from "@/components/ui/card"

import {Badge} from "@/components/ui/badge.jsx"
import {Button} from "@/components/ui/button"
import {Switch} from "@/components/ui/switch.jsx";
import { Label } from "@/components/ui/label";

 export function Task(props){
    const{
        title = "This is the default title",
        description = "This is a default description.",
        status = "todo",
        priority = "normal",
        dueDate= new Date("02,dec,2026"),
    } = props;
    let formatedDate = dueDate.toLocaleDateString("en-GB" ,{
        day : "numeric" , 
        month : "short",
        year: "numeric",
    })
    return(
        <Card className= "w-full mb-8">
            <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle className= "basis-2/3 leading-7">{title}</CardTitle>
                <div>
                    <Badge className= "mr-2" variant="outline">
                        {formatedDate}
                    </Badge>
                   
                      {priority === "normal" &&  (<Badge className= "bg-sky-900" variant="outline">
                        {priority}
                      </Badge>) }
                    
                      {priority === "high" &&  (<Badge className= "bg-red-800" variant="outline">
                        {priority}
                      </Badge>) }
                      
                      {priority === "low" &&  (<Badge className= "bg-green-700" variant="outline">
                        {priority}
                      </Badge>) }
                    
                </div>
            </CardHeader>
            <CardContent>
                <CardDescription>{description } </CardDescription>
            </CardContent>
            <CardFooter className="flex justify-between">
                <div className="flex items-center">
                    <Switch 
                    checked = {status === "inProgress" ? true : false }
                    onCheckedChange ={() =>console.log("jmkj") } 
                    id="in-progress"/>
                    <Label htmlFor="in-progress">
                        In Progress
                    </Label>
                </div>
                <Button>Completed</Button>
            </CardFooter>
        </Card>
    );
 }