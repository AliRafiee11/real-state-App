import DashboardSidbar from "@/layout/DashboardSidbar";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/dist/server/api-utils";
import connectDB from "@/utils/connectDB";
import User from "@/models/User";

 export const metadata = {
  title: "پنل کاربری املاک | پروژه بوتواستارت",
};

async function DashboardLayout({ children }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/signin");

  await connectDB();
  const user = await User.findOne({ email: session.user.email });

  if (!user) return <h3>moshkel</h3>;

  return (
    <DashboardSidbar role={user.role} email={user.email}>
      {children}
    </DashboardSidbar>
  );
}

export default DashboardLayout;
