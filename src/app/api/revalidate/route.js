import { NextResponse } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";

export async function POST() {
  try {
    revalidateTag("homepage", "max");
    revalidatePath("/");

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
