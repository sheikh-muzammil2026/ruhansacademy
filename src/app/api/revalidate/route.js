import { NextResponse } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/authServer";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Authentication required." },
        { status: 401 }
      );
    }

    if (user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Administrator permission required." },
        { status: 403 }
      );
    }

    revalidateTag("homepage", "max");
    revalidateTag("courses", "max");
    revalidatePath("/");
    revalidatePath("/courses");

    return NextResponse.json({
      success: true,
      revalidated: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Revalidation failed.",
      },
      { status: 500 }
    );
  }
}
