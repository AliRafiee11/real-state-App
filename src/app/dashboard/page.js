import DashboardPage from "@/template/DashboardPage";
import { getServerSession } from "next-auth";
import { getServerComponentsHmrCache } from "next/dist/server/app-render/work-unit-async-storage.external";
import { authOptions } from "../api/auth/[...nextauth]/route";
import connectDB from "@/utils/connectDB";

async function Dashboard() {
  await connectDB();
  const session = await getServerSession(authOptions);
  const user = await User.findOne({ email: session.user.email });
  return <DashboardPage createdAt={user.createdAt} />;
}

export default Dashboard;
