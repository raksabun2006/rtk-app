import ButtonComponent from "@/components/ButtonComponent";
import GetCountComponent from "@/components/GetCountComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default function Home() {
  return (
    // <Ca className="max-w-sm">
    //   <CardHeader>
    //     <CardTitle>Project Overview</CardTitle>
    //     <CardDescription>
    //       Track progress and recent activity for your Next.js app.
    //     </CardDescription>
    //   </CardHeader>
    //   <CardContent>
    //     Your design system is ready. Start building your next component.
    //   </CardContent>
    // </Ca
    // rd>
    <>
    <ButtonComponent/>
    <GetCountComponent/>
    </>
  );
}
