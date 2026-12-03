import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="w-screen h-screen fixed top-0 left-0 z-0">
      <div className="w-full h-screen flex justify-center items-center">
        <Suspense>
          <SignUp />
        </Suspense>
      </div>
    </div>
  );
}
