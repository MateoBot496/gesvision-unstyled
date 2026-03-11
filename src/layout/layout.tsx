import type { ReactNode } from "react";
import Navbar from "../components/navbar";

type Props = {
  children: ReactNode;
};

export default function DefaultLayout({ children }: Props) {
  return (
    <div className="w-full min-h-screen ">
        <Navbar></Navbar>
      {children}
    </div>
  );
}