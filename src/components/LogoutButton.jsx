"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";


const LogoutButton = () => {


  const handelLogout = async () => {
    await authClient.signOut();

  
  };

  return (
    <Button
      onClick={handelLogout}
      variant="danger"
      className="rounded-none"
    >
      LogOut
    </Button>
  );
};

export default LogoutButton;