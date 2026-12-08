import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card" ;
import {Input} from "@/components/ui/input.jsx";
import { Button } from "@/components/ui/button";
import {Link} from "react-router";

export default function Login(){
    
    
    return(
        <section className="flex flex-row w-full
         max-w--screen-xl  min-h-screen justify-center
          items-center">
            <div className=" w-4/12" >{
                <Card >
                    <CardHeader>
                        <CardTitle>Login</CardTitle>
                        <CardDescription>
                         Login and Create tasks.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                      
                        <Input className="mb-4" type= "email" placeholder="Email"/>
                        <Input className="mb-4" type= "password" placeholder="Password"/>
                    </CardContent>
                    <CardFooter className="flex flex-row justify-between">
                        <p className="basis-1/2">
                            Don't have a account?{" "}
                           <Link to="/signup" className="hover:text-blue-500">
                            Signup Here
                           </Link>
                        </p>
                        <Button> Login</Button> 
                        </CardFooter>
                </Card>

                 
            }

            </div>
        </section>
    )
}