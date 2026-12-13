'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { 
  Brain, 
  Activity, 
  Zap, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Clock,
  Target,
  Microscope
} from 'lucide-react'

interface NeurobiologicalPhaseProps {
  onComplete: (data: any) => void
  onNext: () => void
}

export function NeurobiologicalPhase({ onComplete, onNext }: NeurobiologicalPhaseProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [responses, setResponses] = useState<any>({
    dopamine_triggers: [],
    withdrawal_intensity: 5,
    craving_frequency: 5,
    reward_sensitivity: [],
    impulse_control: 5,
    habit_automaticity: {
      morning_routine: 5,
      evening_routine: 5,
      work_patterns: 5,
      social_patterns: 5
    },
    addiction_markers: {
      tolerance: false,
      preoccupation: false,
      loss_of_control: false,
      negative_consequences: false,
      failed_attempts: false
    }
  })

  const questions = [
    {
      id: 'dopamine_triggers',
      type: 'multiple_select',
      title: 'Análisis de Disparadores de Dopamina',
      question: '¿Cuáles de estas actividades activan tu sistema de recompensas más intensamente?',
      subtitle: 'La dopamina es un neurotransmisor clave en el circuito de recompensas. Identificar tus disparadores principales nos ayuda a entender tu perfil neurobiológico.',
      options: [
        { 
          id: 'social_media', 
          label: 'Redes sociales y notificaciones', 
          science: 'Dopamina intermitente variable (ratio variable de refuerzo)',
          impact: 'Alto',
          mechanism: 'Activa el núcleo accumbens con patrones impredecibles'
        },
        { 
          id: 'gaming', 
          label: 'Videojuegos y entretenimiento digital', 
          science: 'Loops de recompensa programados',
          impact: 'Muy Alto',
          mechanism: 'Estimulación continua del sistema de recompensas'
        },
        { 
          id: 'shopping', 
          label: 'Compras y adquisiciones', 
          science: 'Gratificación inmediata financiera',
          impact: 'Medio',
          mechanism: 'Liberación de dopamina en anticipación y compra'
        },
        { 
          id: 'food', 
          label: 'Comida procesada, azúcares, snacks', 
          science: 'Respuesta neurobiológica directa',
          impact: 'Alto',
          mechanism: 'Activación directa de receptores de dopamina'
        },
        { 
          id: 'substances', 
          label: 'Alcohol, cafeína u otras sustancias', 
          science: 'Alteración química directa',
          impact: 'Muy Alto',
          mechanism: 'Modificación química de neurotransmisores'
        },
        { 
          id: 'work_achievement', 
          label: 'Logros laborales y reconocimiento', 
          science: 'Validación social estructurada',
          impact: 'Medio',
          mechanism: 'Dopamina asociada a estatus y reconocimiento social'
        }
      ]
    },
    {
      id: 'withdrawal_symptoms',
      type: 'scale',
      title: 'Evaluación de Síndrome de Abstinencia',
      question: 'Cuando no puedes acceder a estas actividades por 6+ horas, ¿qué intensidad de malestar experimentas?',
      subtitle: 'La intensidad de los síntomas de abstinencia indica el nivel de dependencia neurobiológica desarrollada.',
      scale: {
        field: 'withdrawal_intensity',
        min: 1,
        max: 10,
        labels: {
          1: 'Sin malestar notable',
          3: 'Ligera inquietud',
          5: 'Incomodidad moderada',
          7: 'Ansiedad notable',
          10: 'Ansiedad intensa y obsesión'
        },
        science: 'Niveles altos sugieren alteración en receptores de dopamina'
      }
    },
    {
      id: 'addiction_markers',
      type: 'checklist',
      title: 'Marcadores Clínicos de Adicción',
      question: '¿Cuáles de estos patrones reconoces en tu comportamiento?',
      subtitle: 'Estos son los criterios científicos utilizados para evaluar dependencia comportamental según el DSM-5.',
      options: [
        {
          id: 'tolerance',
          label: 'Tolerancia',
          description: 'Necesito cada vez más tiempo/intensidad para sentir el mismo efecto',
          science: 'Downregulation de receptores de dopamina'
        },
        {
          id: 'preoccupation',
          label: 'Preocupación mental',
          description: 'Pienso frecuentemente en estas actividades cuando no las estoy haciendo',
          science: 'Hiperactivación de la corteza prefrontal'
        },
        {
          id: 'loss_of_control',
          label: 'Pérdida de control',
          description: 'A menudo hago estas actividades más tiempo del que planeo',
          science: 'Deterioro del control ejecutivo frontal'
        },
        {
          id: 'negative_consequences',
          label: 'Consecuencias negativas',
          description: 'Estas actividades han afectado negativamente trabajo, relaciones o salud',
          science: 'Priorización del sistema de recompensas sobre consecuencias'
        },
        {
          id: 'failed_attempts',
          label: 'Intentos fallidos de control',
          description: 'He intentado reducir o controlar estas actividades sin éxito',
          science: 'Debilitamiento de circuitos de autorregulación'
        }
      ]
    },
    {
      id: 'impulse_control',
      type: 'scale',
      title: 'Evaluación de Control de Impulsos',
      question: 'En general, ¿qué tan bien puedes resistir impulsos inmediatos por beneficios a largo plazo?',
      subtitle: 'El control de impulsos está mediado por la corteza prefrontal y es crucial para el cambio de comportamiento.',
      scale: {
        field: 'impulse_control',
        min: 1,
        max: 10,
        labels: {
          1: 'Muy difícil resistir impulsos',
          5: 'A veces puedo resistir',
          10: 'Excelente autocontrol'
        },
        science: 'Relacionado con la función ejecutiva de la corteza prefrontal'
      }
    },
    {
      id: 'habit_automaticity',
      type: 'multiple_scales',
      title: 'Análisis de Automaticidad de Hábitos',
      question: '¿Qué tan automáticos/inconscientes son tus patrones en estas áreas?',
      subtitle: 'La automaticidad indica qué tan profundamente arraigados están los patrones en los ganglios basales.',
      scales: [
        {
          field: 'morning_routine',
          label: 'Rutina matutina',
          description: 'Qué haces al despertar (revisar teléfono, redes sociales, etc.)'
        },
        {
          field: 'evening_routine',
          label: 'Rutina nocturna',
          description: 'Actividades antes de dormir'
        },
        {
          field: 'work_patterns',
          label: 'Patrones laborales',
          description: 'Comportamientos durante tiempo de trabajo'
        },
        {
          field: 'social_patterns',
          label: 'Patrones sociales',
          description: 'Comportamientos en situaciones sociales'
        }
      ],
      scaleLabels: {
        1: 'Muy consciente/controlado',
        5: 'Parcialmente automático',
        10: 'Completamente automático'
      }
    }
  ]

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleResponse = (questionId: string, value: any) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Complete phase
      onComplete(responses)
      onNext()
    }
  }

  const renderQuestion = () => {
    switch (currentQ.type) {
      case 'multiple_select':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {currentQ.options?.map((option) => {
                const isSelected = responses[currentQ.id]?.includes(option.id)
                return (
                  <div
                    key={option.id}
                    className={`neuro-card p-6 cursor-pointer transition-all ${
                      isSelected ? 'ring-2 ring-blue-400 bg-blue-50' : 'hover:shadow-lg'
                    }`}
                    onClick={() => {
                      const current = responses[currentQ.id] || []
                      const updated = isSelected 
                        ? current.filter((id: string) => id !== option.id)
                        : [...current, option.id]
                      handleResponse(currentQ.id, updated)
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
                          }`}>
                            {isSelected && <CheckCircle className="h-4 w-4 text-white" />}
                          </div>
                          <h4 className="font-semibold text-gray-900">{option.label}</h4>
                        </div>
                        <p className="text-blue-700 text-sm mb-2 molecular-text">{option.science}</p>
                        <p className="text-gray-600 text-sm">{option.mechanism}</p>
                      </div>
                      <Badge 
                        variant={option.impact === 'Muy Alto' ? 'danger' : option.impact === 'Alto' ? 'warning' : 'primary'}
                        size="sm"
                      >
                        {option.impact}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )

      case 'scale':
        return (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {responses[currentQ.scale.field] || currentQ.scale.min}
                </div>
                <div className="text-lg text-gray-700">
                  {currentQ.scale.labels[responses[currentQ.scale.field]] || currentQ.scale.labels[currentQ.scale.min]}
                </div>
              </div>
              
              <div className="space-y-4">
                <input
                  type="range"
                  min={currentQ.scale.min}
                  max={currentQ.scale.max}
                  value={responses[currentQ.scale.field] || currentQ.scale.min}
                  onChange={(e) => handleResponse(currentQ.scale.field, parseInt(e.target.value))}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{currentQ.scale.labels[currentQ.scale.min]}</span>
                  <span>{currentQ.scale.labels[Math.floor((currentQ.scale.min + currentQ.scale.max) / 2)]}</span>
                  <span>{currentQ.scale.labels[currentQ.scale.max]}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Microscope className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Base Científica</span>
              </div>
              <p className="text-sm text-blue-700">{currentQ.scale.science}</p>
            </div>
          </div>
        )

      case 'checklist':
        return (
          <div className="space-y-4">
            {currentQ.options?.map((option) => {
              const isChecked = responses[currentQ.id]?.[option.id]
              return (
                <div
                  key={option.id}
                  className={`neuro-card p-6 cursor-pointer transition-all ${
                    isChecked ? 'ring-2 ring-red-400 bg-red-50' : 'hover:shadow-lg'
                  }`}
                  onClick={() => {
                    handleResponse(currentQ.id, {
                      ...responses[currentQ.id],
                      [option.id]: !isChecked
                    })
                  }}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-6 h-6 rounded border-2 flex items-center justify-center mt-1 ${
                      isChecked ? 'bg-red-500 border-red-500' : 'border-gray-300'
                    }`}>
                      {isChecked && <CheckCircle className="h-4 w-4 text-white" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{option.label}</h4>
                      <p className="text-gray-700 text-sm mb-2">{option.description}</p>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" size="sm" className="text-purple-600 border-purple-300">
                          <Brain className="h-3 w-3 mr-1" />
                          Neurociencia
                        </Badge>
                        <span className="text-xs text-purple-600">{option.science}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )

      case 'multiple_scales':
        return (
          <div className="space-y-6">
            {currentQ.scales?.map((scale) => (
              <div key={scale.field} className="neuro-card p-6">
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-1">{scale.label}</h4>
                  <p className="text-gray-600 text-sm">{scale.description}</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Automaticidad:</span>
                    <span className="font-semibold text-blue-600">
                      {responses.habit_automaticity[scale.field] || 5}/10
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={responses.habit_automaticity[scale.field] || 5}
                    onChange={(e) => {
                      const newValue = parseInt(e.target.value)
                      handleResponse('habit_automaticity', {
                        ...responses.habit_automaticity,
                        [scale.field]: newValue
                      })
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{currentQ.scaleLabels[1]}</span>
                    <span>{currentQ.scaleLabels[5]}</span>
                    <span>{currentQ.scaleLabels[10]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )

      default:
        return <div>Tipo de pregunta no reconocido</div>
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress Header */}
      <div className="neuro-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Fase Neurobiológica</h3>
              <p className="text-sm text-gray-600">Pregunta {currentQuestion + 1} de {questions.length}</p>
            </div>
          </div>
          <Badge variant="primary" className="text-blue-600">
            {Math.round(progress)}% Completado
          </Badge>
        </div>
        <ProgressBar progress={progress} className="h-2" />
      </div>

      {/* Question Content */}
      <Card className="neuro-card">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="scientific-title text-2xl mb-3">
                {currentQ.title}
              </CardTitle>
              <h3 className="text-lg text-gray-800 mb-3 font-medium">
                {currentQ.question}
              </h3>
              <p className="neural-subtitle text-gray-600 leading-relaxed">
                {currentQ.subtitle}
              </p>
            </div>
            <Badge variant="outline" className="text-purple-600 border-purple-300 ml-4">
              <Microscope className="h-4 w-4 mr-1" />
              Científico
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {renderQuestion()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button 
          variant="outline" 
          disabled={currentQuestion === 0}
          onClick={() => setCurrentQuestion(currentQuestion - 1)}
        >
          Pregunta Anterior
        </Button>
        
        <Button 
          onClick={handleNext}
          className="quantum-btn px-8"
        >
          {currentQuestion === questions.length - 1 ? (
            <>Completar Fase Neurobiológica</>
          ) : (
            <>Siguiente Pregunta</>
          )}
        </Button>
      </div>
    </div>
  )
}



