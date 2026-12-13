import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const neurobiologicalSchema = z.object({
  phase: z.literal('neurobiological'),
  responses: z.object({
    dopamine_triggers: z.array(z.string()),
    withdrawal_intensity: z.number().min(1).max(10),
    craving_frequency: z.number().min(1).max(10),
    reward_sensitivity: z.array(z.string()),
    impulse_control: z.number().min(1).max(10),
    habit_automaticity: z.object({
      morning_routine: z.number().min(1).max(10),
      evening_routine: z.number().min(1).max(10),
      work_patterns: z.number().min(1).max(10),
      social_patterns: z.number().min(1).max(10)
    }),
    addiction_markers: z.object({
      tolerance: z.boolean(),
      preoccupation: z.boolean(),
      loss_of_control: z.boolean(),
      negative_consequences: z.boolean(),
      failed_attempts: z.boolean()
    })
  })
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const assessmentData = neurobiologicalSchema.parse(body)

    // Calculate neurobiological scores
    const scores = calculateNeurobiologicalScores(assessmentData.responses)
    
    // Create or update assessment record
    const assessment = await prisma.neurobiologicalAssessment.upsert({
      where: { userId: session.user.id },
      update: {
        responses: assessmentData.responses,
        scores: scores,
        completedAt: new Date()
      },
      create: {
        userId: session.user.id,
        responses: assessmentData.responses,
        scores: scores,
        completedAt: new Date()
      }
    })

    return NextResponse.json({
      assessment,
      insights: generateNeurobiologicalInsights(scores)
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: 'Datos inválidos', errors: error.errors },
        { status: 400 }
      )
    }

    console.error('Neurobiological assessment error:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

function calculateNeurobiologicalScores(responses: any) {
  // Dopamine Dysregulation Score (0-100)
  const dopamineScore = calculateDopamineScore(responses)
  
  // Addiction Risk Score (0-100)
  const addictionScore = calculateAddictionScore(responses)
  
  // Impulse Control Score (0-100)
  const impulseScore = 100 - (responses.impulse_control * 10)
  
  // Habit Automaticity Score (0-100)
  const habitScore = calculateHabitScore(responses.habit_automaticity)
  
  // Neural Plasticity Potential (0-100)
  const plasticityScore = calculatePlasticityScore(responses)

  return {
    dopamine_dysregulation: dopamineScore,
    addiction_risk: addictionScore,
    impulse_control: impulseScore,
    habit_automaticity: habitScore,
    neural_plasticity: plasticityScore,
    overall_score: Math.round((dopamineScore + addictionScore + impulseScore + habitScore + plasticityScore) / 5)
  }
}

function calculateDopamineScore(responses: any): number {
  const triggerWeight = {
    'social_media': 15,
    'gaming': 20,
    'shopping': 12,
    'food': 18,
    'substances': 25,
    'work_achievement': 8
  }
  
  let score = 0
  responses.dopamine_triggers.forEach((trigger: string) => {
    score += triggerWeight[trigger] || 10
  })
  
  // Add withdrawal intensity impact
  score += (responses.withdrawal_intensity * 3)
  
  // Add craving frequency impact
  score += (responses.craving_frequency * 2)
  
  return Math.min(score, 100)
}

function calculateAddictionScore(responses: any): number {
  const markers = responses.addiction_markers
  let score = 0
  
  // Each marker contributes to addiction risk
  if (markers.tolerance) score += 20
  if (markers.preoccupation) score += 25
  if (markers.loss_of_control) score += 30
  if (markers.negative_consequences) score += 15
  if (markers.failed_attempts) score += 10
  
  return Math.min(score, 100)
}

function calculateHabitScore(habitData: any): number {
  const average = (habitData.morning_routine + habitData.evening_routine + 
                  habitData.work_patterns + habitData.social_patterns) / 4
  return average * 10
}

function calculatePlasticityScore(responses: any): number {
  // Higher plasticity = better ability to change
  let score = 100
  
  // Reduce based on addiction markers
  const markers = responses.addiction_markers
  if (markers.tolerance) score -= 15
  if (markers.preoccupation) score -= 20
  if (markers.loss_of_control) score -= 25
  
  // Adjust based on withdrawal intensity
  score -= (responses.withdrawal_intensity * 2)
  
  return Math.max(score, 0)
}

function generateNeurobiologicalInsights(scores: any): string[] {
  const insights = []
  
  if (scores.dopamine_dysregulation > 70) {
    insights.push("Tu sistema de recompensas muestra signos significativos de desregulación. Esto sugiere que actividades normales pueden parecer menos gratificantes.")
  }
  
  if (scores.addiction_risk > 60) {
    insights.push("Los patrones evaluados indican un riesgo elevado de comportamientos adictivos. Recomendamos intervención especializada.")
  }
  
  if (scores.neural_plasticity > 70) {
    insights.push("Tu cerebro muestra una alta capacidad de neuroplasticidad, lo que es excelente para implementar cambios duraderos.")
  }
  
  if (scores.impulse_control < 40) {
    insights.push("El control de impulsos es un área que requiere atención. Técnicas de mindfulness y regulación emocional serán clave.")
  }
  
  return insights
}



