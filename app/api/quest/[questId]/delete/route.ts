import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function DELETE(
    request:Request,
    {params} : {params: Promise<{questId: string}>}
) {
    try {
        const {questId} = await params;
        const quest = await prisma.quest.findUnique({
            where: {id: questId},
        });
        if(!quest){
            return NextResponse.json(
                {success: false, error: "Quest not found"},
                {status:404}
            );
        }
        await prisma.quest.delete({
            where: {id: questId},
        });
        return NextResponse.json({
            success: true,
            message: "Quest deleted successfully",
        });
    } catch(error){
        console.error("Error deleting quest", error);
        return NextResponse.json(
            {success: false, error: "Failed to delete quest" },
            {status: 500}
        );
    }
}