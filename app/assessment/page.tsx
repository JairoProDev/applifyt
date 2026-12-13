'use client'

import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { 
  Brain, 
  Activity, 
  Target, 
  Zap, 
  Heart,
  Eye,
  Users,
  DollarSign,
  Briefcase,
  Home,
  BookOpen,
  Smartphone,
  Coffee,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Microscope,
  BarChart3,
  Clock
} from 'lucide-react'
import toast from 'react-hot-toast'
import { NeurobiologicalPhase } from '@/components/assessment/NeurobiologicalPhase'

interface AssessmentData {
  currentPhase: number
  totalPhases: number
  responses: Record<string, any>
  scores: Record<string, number>
  insights: string[]
}

export default function ScientificAssessmentPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    currentPhase: 1,
    totalPhases: 8,
    responses: {},
    scores: {},
    insights: []
  })

  if (!session) {
    router.push('/auth/signin')
    return null
  }

  // Fases del diagnóstico científico
  const phases = [
    {
      id: 1,
      title: 'Análisis Neurobiológico Inicial',
      subtitle: 'Mapeo de patrones de dopamina y circuitos de recompensa',
      icon: Brain,
      color: 'from-purple-500 to-indigo-600',
      description: 'Evaluamos tu sistema de recompensas neurológico para identificar bucles de hábitos y adicciones'
    },
    {
      id: 2,
      title: 'Assessment de Regulación Emocional',
      subtitle: 'Análisis del sistema límbico y respuesta al estrés',
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      description: 'Medimos tu capacidad de autorregulación emocional y manejo del estrés cortical'
    },
    {
      id: 3,
      title: 'Evaluación Cognitivo-Conductual',
      subtitle: 'Mapping de sesgos cognitivos y patrones de pensamiento',
      icon: Eye,
      color: 'from-blue-500 to-cyan-600',
      description: 'Identificamos distorsiones cognitivas y patrones de pensamiento limitantes'
    },
    {
      id: 4,
      title: 'Análisis de Sistemas Sociales',
      subtitle: 'Evaluación de influencia social y entorno relacional',
      icon: Users,
      color: 'from-green-500 to-emerald-600',
      description: 'Analizamos tu red social y su impacto en tus comportamientos'
    },
    {
      id: 5,
      title: 'Assessment Financiero-Temporal',
      subtitle: 'Análisis de gestión de recursos y priorización',
      icon: DollarSign,
      color: 'from-yellow-500 to-orange-600',
      description: 'Evaluamos tu relación con el tiempo, dinero y gestión de recursos'
    },
    {
      id: 6,
      title: 'Evaluación de Propósito y Valores',
      subtitle: 'Análisis existencial y alineación de valores',
      icon: Target,
      color: 'from-purple-500 to-pink-600',
      description: 'Identificamos tu sistema de valores y grado de alineación vital'
    },
    {
      id: 7,
      title: 'Assessment de Capacidades Físicas',
      subtitle: 'Evaluación de energía biológica y vitalidad',
      icon: Activity,
      color: 'from-green-500 to-blue-600',
      description: 'Analizamos tu estado físico, energético y capacidad de rendimiento'
    },
    {
      id: 8,
      title: 'Síntesis y Mapping Científico',
      subtitle: 'Integración multidimensional y plan de transformación',
      icon: Microscope,
      color: 'from-indigo-500 to-purple-600',
      description: 'Creamos tu perfil científico completo y metodología personalizada'
    }
  ]

  const currentPhaseData = phases.find(p => p.id === assessmentData.currentPhase)

  const renderPhaseContent = () => {
    switch (assessmentData.currentPhase) {
      case 1:
        return <NeurobiologicalAssessment />
      case 2:
        return <EmotionalRegulationAssessment />
      case 3:
        return <CognitiveBehavioralAssessment />
      case 4:
        return <SocialSystemsAssessment />
      case 5:
        return <FinancialTemporalAssessment />
      case 6:
        return <PurposeValuesAssessment />
      case 7:
        return <PhysicalCapabilitiesAssessment />
      case 8:
        return <ScientificSynthesis />
      default:
        return <NeurobiologicalAssessment />
    }
  }

  const handleNextPhase = () => {
    if (assessmentData.currentPhase < assessmentData.totalPhases) {
      setAssessmentData(prev => ({
        ...prev,
        currentPhase: prev.currentPhase + 1
      }))
    }
  }

  const progress = (assessmentData.currentPhase / assessmentData.totalPhases) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header científico */}
      <div className="border-b border-gray-800 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Microscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Assessment Científico Multidimensional
                </h1>
                <p className="text-blue-200">
                  Diagnóstico neurobiológico basado en evidencia empírica
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-blue-300 border-blue-300">
                <Brain className="h-4 w-4 mr-1" />
                Fase {assessmentData.currentPhase}/{assessmentData.totalPhases}
              </Badge>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{Math.round(progress)}%</div>
                <div className="text-blue-200 text-sm">Completado</div>
              </div>
            </div>
          </div>
          
          {/* Barra de progreso científica */}
          <div className="mt-6">
            <div className="relative">
              <div className="flex justify-between mb-2">
                {phases.map((phase, index) => (
                  <div 
                    key={phase.id}
                    className={`flex flex-col items-center ${
                      phase.id <= assessmentData.currentPhase 
                        ? 'text-blue-300' 
                        : 'text-gray-500'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                      phase.id < assessmentData.currentPhase
                        ? 'border-green-400 bg-green-400 text-white'
                        : phase.id === assessmentData.currentPhase
                        ? 'border-blue-400 bg-blue-400 text-white'
                        : 'border-gray-600 text-gray-400'
                    }`}>
                      {phase.id < assessmentData.currentPhase ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        phase.id
                      )}
                    </div>
                    <div className="text-xs mt-1 text-center max-w-16">
                      {phase.title.split(' ')[0]}
                    </div>
                  </div>
                ))}
              </div>
              <ProgressBar progress={progress} className="h-2 bg-gray-800" />
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Información de la fase actual */}
        {currentPhaseData && (
          <Card className="mb-8 bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="flex items-start space-x-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${currentPhaseData.color} rounded-2xl flex items-center justify-center`}>
                  <currentPhaseData.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {currentPhaseData.title}
                  </h2>
                  <h3 className="text-lg text-blue-300 mb-3">
                    {currentPhaseData.subtitle}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {currentPhaseData.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Contenido de la fase */}
        <div className="space-y-6">
          {renderPhaseContent()}
        </div>

        {/* Navegación */}
        <div className="flex justify-between items-center mt-8">
          <Button 
            variant="outline" 
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
            disabled={assessmentData.currentPhase === 1}
          >
            Fase Anterior
          </Button>
          
          <Button 
            onClick={handleNextPhase}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8"
            disabled={assessmentData.currentPhase === assessmentData.totalPhases}
          >
            {assessmentData.currentPhase === assessmentData.totalPhases ? (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generar Plan Científico
              </>
            ) : (
              <>
                Continuar Assessment
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

// Componente para la primera fase
function NeurobiologicalAssessment() {
  return <NeurobiologicalPhase 
    onComplete={(data) => console.log('Neurobiological data:', data)}
    onNext={() => console.log('Moving to next phase')}
  />
}

// Placeholder para otras fases
function EmotionalRegulationAssessment() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <Heart className="h-16 w-16 text-red-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Assessment de Regulación Emocional</h3>
        <p className="text-gray-300">Evaluación del sistema límbico en desarrollo...</p>
      </CardContent>
    </Card>
  )
}

function CognitiveBehavioralAssessment() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <Eye className="h-16 w-16 text-blue-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Assessment Cognitivo-Conductual</h3>
        <p className="text-gray-300">Mapping de sesgos cognitivos en desarrollo...</p>
      </CardContent>
    </Card>
  )
}

function SocialSystemsAssessment() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <Users className="h-16 w-16 text-green-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Assessment de Sistemas Sociales</h3>
        <p className="text-gray-300">Análisis de influencia social en desarrollo...</p>
      </CardContent>
    </Card>
  )
}

function FinancialTemporalAssessment() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <DollarSign className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Assessment Financiero-Temporal</h3>
        <p className="text-gray-300">Análisis de gestión de recursos en desarrollo...</p>
      </CardContent>
    </Card>
  )
}

function PurposeValuesAssessment() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <Target className="h-16 w-16 text-purple-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Assessment de Propósito y Valores</h3>
        <p className="text-gray-300">Análisis existencial en desarrollo...</p>
      </CardContent>
    </Card>
  )
}

function PhysicalCapabilitiesAssessment() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <Activity className="h-16 w-16 text-green-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Assessment de Capacidades Físicas</h3>
        <p className="text-gray-300">Evaluación de energía biológica en desarrollo...</p>
      </CardContent>
    </Card>
  )
}

function ScientificSynthesis() {
  return (
    <Card className="bg-gradient-to-r from-gray-900/90 to-slate-900/90 border-gray-700 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <Microscope className="h-16 w-16 text-indigo-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Síntesis Científica Completa</h3>
        <p className="text-gray-300">Integración multidimensional y plan personalizado...</p>
      </CardContent>
    </Card>
  )
}