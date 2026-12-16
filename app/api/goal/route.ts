import { NextResponse } from "next/server";
import { prisma} from "@/lib/prisma";
import { describe } from "node:test";
export async function POST(request: Request){
    try{
        const body = await request.json();
        const {title,desciption, category, priority, targetDate, milestones } = body;
        if(!title || title.trim().length < 3){
            return NextResponse.json(
                {success:false, error: "Title must be at least 3 characters"},
                {status: 400}
            );
        }
        const player = await prisma.player.findFirst();
        if(!player){
            return NextResponse.json(
                {success: false, error: "Player not found"},
                {status: 404}
            );
        }
        const goal = await prisma.goal.create({
            data: {
                title: title.trim(),
                description: description?.trim() || "General",
                priority: priority || "MEDIUM",
                targetDate: targetDate ? new Date(targetDate) : null,
                playerId : player.id,
                milestones:{
                    create: milestones?.map((m: any, index: number) => ({
                        title:m.title,
                        description: m.description || null,
                        order: index,
                    })) || [],
                }.
            }
        })
    }
}