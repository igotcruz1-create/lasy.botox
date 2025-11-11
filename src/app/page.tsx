"use client"

import { useState } from 'react'
import { Check, Star, Shield, Clock, Users, Award, Heart, Zap, Gift, Camera, TrendingUp, Calendar, Medal, Droplets, Apple, Play, ArrowRight, CheckCircle, Sparkles } from 'lucide-react'

export default function LazyBotoxLanding() {
  const [currentView, setCurrentView] = useState('landing')
  const [freeTrialsUsed, setFreeTrialsUsed] = useState(0)
  const [userProgress, setUserProgress] = useState({
    streak: 3,
    medals: 2,
    hydrationLevel: 75,
    skinScore: 8.2
  })

  // Simulação de dados do usuário
  const [dailyTasks, setDailyTasks] = useState([
    { id: 1, task: 'Tirar foto do rosto', completed: false, points: 10 },
    { id: 2, task: 'Beber 2L de água', completed: true, points: 5 },
    { id: 3, task: 'Aplicar protetor solar', completed: true, points: 8 },
    { id: 4, task: 'Comer frutas/vegetais', completed: false, points: 6 },
    { id: 5, task: 'Fazer limpeza facial', completed: false, points: 12 }
  ])

  const [photos, setPhotos] = useState([
    { id: 1, date: '2024-01-15', score: 7.8, improvement: '+0.3' },
    { id: 2, date: '2024-01-14', score: 7.5, improvement: '+0.2' },
    { id: 3, date: '2024-01-13', score: 7.3, improvement: '+0.1' }
  ])

  const medals = [
    { name: 'Hidratação Mestre', icon: '💧', earned: true, description: '7 dias seguidos bebendo 2L de água' },
    { name: 'Foto Consistente', icon: '📸', earned: true, description: '5 dias seguidos tirando fotos' },
    { name: 'Pele Saudável', icon: '🥗', earned: false, description: 'Comer saudável por 10 dias' },
    { name: 'Proteção Solar', icon: '☀️', earned: false, description: 'Usar protetor por 14 dias' }
  ]

  const completeTask = (taskId: number) => {
    setDailyTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: true } : task
    ))
  }

  const takePhoto = () => {
    if (freeTrialsUsed >= 10) {
      alert('Você usou todos os seus 10 testes grátis! Assine para continuar.')
      return
    }
    
    setFreeTrialsUsed(prev => prev + 1)
    const newScore = (Math.random() * 2 + 7).toFixed(1)
    const newPhoto = {
      id: photos.length + 1,
      date: new Date().toISOString().split('T')[0],
      score: parseFloat(newScore),
      improvement: '+0.2'
    }
    setPhotos(prev => [newPhoto, ...prev])
    completeTask(1)
    
    // Simular melhoria no score geral
    setUserProgress(prev => ({
      ...prev,
      skinScore: parseFloat(newScore)
    }))
  }

  const renderLanding = () => (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Fundo com estrelas verdes brilhantes */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(2px 2px at 20px 30px, #10b981, transparent),
                           radial-gradient(2px 2px at 40px 70px, #34d399, transparent),
                           radial-gradient(1px 1px at 90px 40px, #6ee7b7, transparent),
                           radial-gradient(1px 1px at 130px 80px, #10b981, transparent),
                           radial-gradient(2px 2px at 160px 30px, #34d399, transparent)`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 100px'
        }}>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              LazyBotox.Pro
            </div>
            <button 
              onClick={() => setCurrentView('app')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold transition-all"
            >
              Testar Grátis
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-green-400" />
              <span className="text-green-400 font-semibold">REVOLUCIONÁRIO</span>
              <Sparkles className="w-6 h-6 text-green-400" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              ANALISE A EVOLUÇÃO DO SEU ROSTO
              <span className="block bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                DIARIAMENTE
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Você investiu no seu procedimento estético, mas como saber se está evoluindo corretamente? 
              <span className="text-green-400 font-semibold"> LazyBotox transforma sua rotina de cuidados em dados científicos precisos.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button 
                onClick={() => setCurrentView('app')}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-4 rounded-full text-lg font-bold shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                🚀 COMEÇAR AGORA - 10 ANÁLISES GRÁTIS
              </button>
              <button className="border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-8 py-4 rounded-full text-lg font-bold transition-all duration-300">
                📹 Ver Resultados Reais
              </button>
            </div>

            {/* Modelos com resultados */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-green-500/20">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616c9c5b8b2?w=400&h=500&fit=crop&crop=face" 
                  alt="Modelo 1 - Resultados LazyBotox"
                  className="w-full h-64 object-cover rounded-xl mb-4"
                />
                <div className="text-left">
                  <h3 className="text-xl font-bold text-green-400 mb-2">Marina, 32 anos</h3>
                  <p className="text-gray-300 mb-3">"Em 30 dias, meu score de pele subiu de 6.2 para 9.1. O app me mostrou exatamente quando fazer o retoque!"</p>
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm text-gray-400">Há 2 dias</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-green-500/20">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face" 
                  alt="Modelo 2 - Resultados LazyBotox"
                  className="w-full h-64 object-cover rounded-xl mb-4"
                />
                <div className="text-left">
                  <h3 className="text-xl font-bold text-green-400 mb-2">Carla, 28 anos</h3>
                  <p className="text-gray-300 mb-3">"Nunca soube quando era o momento certo para refazer. Agora tenho dados científicos!"</p>
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm text-gray-400">Há 1 semana</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section className="py-20 px-4 bg-gradient-to-b from-transparent to-gray-900/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Por que <span className="text-green-400">milhares de mulheres</span> escolhem LazyBotox?
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Camera className="w-8 h-8" />,
                  title: "MONITORE sua evolução diariamente",
                  description: "Análise científica com IA que detecta mudanças invisíveis ao olho humano"
                },
                {
                  icon: <TrendingUp className="w-8 h-8" />,
                  title: "OTIMIZE o timing dos seus procedimentos",
                  description: "Saiba exatamente quando refazer baseado em dados reais, não no 'achismo'"
                },
                {
                  icon: <Award className="w-8 h-8" />,
                  title: "CONQUISTE medalhas por cuidar da pele",
                  description: "Sistema de gamificação que te motiva a manter a rotina de cuidados"
                },
                {
                  icon: <Droplets className="w-8 h-8" />,
                  title: "ACOMPANHE hidratação e alimentação",
                  description: "Dados científicos sobre como seus hábitos impactam os resultados"
                },
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "PROTEJA seu investimento estético",
                  description: "Evite procedimentos desnecessários ou tardios com alertas inteligentes"
                },
                {
                  icon: <Zap className="w-8 h-8" />,
                  title: "ACELERE seus resultados naturalmente",
                  description: "Rotinas personalizadas que potencializam os efeitos do seu tratamento"
                }
              ].map((benefit, index) => (
                <div key={index} className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300">
                  <div className="text-green-400 mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-green-400">{benefit.title}</h3>
                  <p className="text-gray-300">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vídeo de Depoimentos */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Veja como <span className="text-green-400">4 mulheres</span> transformaram seus cuidados
            </h2>
            
            <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 mb-12">
              <div className="aspect-video bg-black rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=450&fit=crop" 
                  alt="Vídeo de depoimentos"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300">
                    <Play className="w-8 h-8 ml-1" />
                  </button>
                </div>
              </div>
              <p className="text-xl text-gray-300">
                "Descobri que estava refazendo botox muito cedo. O app me economizou R$ 3.000 em procedimentos desnecessários!" 
                <span className="text-green-400 font-semibold">- Ana Paula, empresária</span>
              </p>
            </div>

            {/* Grid de depoimentos */}
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  name: "Juliana Santos",
                  age: "35 anos",
                  image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
                  quote: "Minha pele nunca esteve tão bem! O app me ensinou quando hidratar, quando fazer limpeza... É como ter uma esteticista 24h.",
                  result: "Score subiu de 6.8 para 9.2"
                },
                {
                  name: "Patricia Lima",
                  age: "29 anos", 
                  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
                  quote: "Economizei mais de R$ 2.000 sabendo o momento exato de refazer o procedimento. Dados não mentem!",
                  result: "Otimizou 3 procedimentos"
                },
                {
                  name: "Fernanda Costa",
                  age: "41 anos",
                  image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face", 
                  quote: "As medalhas me motivaram a cuidar melhor da pele. Hoje tenho uma rotina que realmente funciona!",
                  result: "15 medalhas conquistadas"
                },
                {
                  name: "Roberta Alves",
                  age: "33 anos",
                  image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=300&fit=crop&crop=face",
                  quote: "Finalmente entendi como minha alimentação afeta os resultados. Mudou minha vida completamente!",
                  result: "Resultados 40% melhores"
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-green-500/20">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-green-400">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.age}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
                  <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                    {testimonial.result}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Oferta */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900/30 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm p-8 rounded-2xl border-2 border-green-500/40">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                O que você recebe <span className="text-green-400">HOJE</span>
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="text-left space-y-4">
                  {[
                    "✅ Análise diária com IA avançada",
                    "✅ Relatórios científicos personalizados", 
                    "✅ Sistema de medalhas e gamificação",
                    "✅ Alertas inteligentes para procedimentos",
                    "✅ Acompanhamento de hidratação e nutrição"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
                
                <div className="text-left space-y-4">
                  {[
                    "✅ Suporte dedicado 24/7",
                    "✅ Atualizações automáticas",
                    "✅ Backup na nuvem dos seus dados",
                    "✅ Acesso vitalício às funcionalidades",
                    "✅ Comunidade exclusiva de usuárias"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Garantia */}
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Shield className="w-8 h-8 text-green-400" />
                  <h3 className="text-2xl font-bold text-green-400">GARANTIA DE 7 DIAS</h3>
                </div>
                <p className="text-gray-300 text-lg">
                  Teste por 7 dias completos. Se não ficar satisfeita, devolvemos 100% do valor. 
                  <span className="text-green-400 font-semibold"> Sem perguntas, sem burocracia.</span>
                </p>
              </div>

              {/* Preço e CTA */}
              <div className="mb-8">
                <div className="text-gray-400 text-xl line-through mb-2">De R$ 197,00</div>
                <div className="text-5xl font-bold text-green-400 mb-2">R$ 97,00</div>
                <div className="text-gray-300">Pagamento único • Acesso vitalício</div>
              </div>

              <button 
                onClick={() => setCurrentView('app')}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-12 py-6 rounded-full text-2xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300 mb-4"
              >
                🚀 QUERO COMEÇAR AGORA
              </button>
              
              <p className="text-gray-400 text-sm">
                Mais de 10.000 mulheres já transformaram seus cuidados • Avaliação 4.9/5 ⭐
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-gray-800">
          <div className="max-w-6xl mx-auto text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent mb-4">
              LazyBotox.Pro
            </div>
            <p className="text-gray-400 mb-6">
              A revolução no acompanhamento de procedimentos estéticos
            </p>
            <div className="flex justify-center gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-green-400 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-green-400 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-green-400 transition-colors">Suporte</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )

  const renderHome = () => (
    <div className="space-y-6">
      {/* Header com progresso */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold">Olá, Usuária! 👋</h2>
            <p className="opacity-90">Vamos cuidar da sua pele hoje?</p>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-75">Testes Grátis</div>
            <div className="text-xl font-bold">{10 - freeTrialsUsed}/10</div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{userProgress.streak}</div>
            <div className="text-sm opacity-75">Dias seguidos</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{userProgress.medals}</div>
            <div className="text-sm opacity-75">Medalhas</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{userProgress.skinScore}</div>
            <div className="text-sm opacity-75">Score da pele</div>
          </div>
        </div>
      </div>

      {/* Análise rápida */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Camera className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold">Análise Diária</h3>
        </div>
        
        <button 
          onClick={takePhoto}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
          disabled={freeTrialsUsed >= 10}
        >
          {freeTrialsUsed >= 10 ? 'Testes Grátis Esgotados' : `📸 Tirar Foto (${10 - freeTrialsUsed} restantes)`}
        </button>
        
        {freeTrialsUsed >= 10 && (
          <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-orange-800 text-sm">
              <strong>Testes grátis esgotados!</strong> Assine o plano premium para continuar analisando sua evolução.
            </p>
            <button 
              onClick={() => setCurrentView('landing')}
              className="mt-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              Ver Planos
            </button>
          </div>
        )}
      </div>

      {/* Tarefas diárias */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Award className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold">Tarefas de Hoje</h3>
        </div>
        
        <div className="space-y-3">
          {dailyTasks.map(task => (
            <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <button
                onClick={() => completeTask(task.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  task.completed 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : 'border-gray-300 hover:border-green-500'
                }`}
              >
                {task.completed && <Check className="w-4 h-4" />}
              </button>
              <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                {task.task}
              </span>
              <span className="text-green-600 font-semibold">+{task.points}pts</span>
            </div>
          ))}
        </div>
      </div>

      {/* Próximo procedimento */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
        <div className="flex items-center gap-3 mb-3">
          <Calendar className="w-6 h-6 text-green-600" />
          <h3 className="text-lg font-bold text-green-900">Próximo Procedimento</h3>
        </div>
        <p className="text-green-700 mb-3">
          Baseado na sua evolução, recomendamos um retoque em <strong>15 dias</strong>
        </p>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
          Agendar Consulta
        </button>
      </div>
    </div>
  )

  const renderProgress = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Sua Evolução</h2>
      
      {/* Gráfico de evolução */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold">Score da Pele</h3>
        </div>
        
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-green-600 mb-2">{userProgress.skinScore}</div>
          <div className="text-gray-600">Melhoria de +0.8 nos últimos 7 dias</div>
        </div>
        
        <div className="space-y-3">
          {photos.map(photo => (
            <div key={photo.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">{photo.date}</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{photo.score}</span>
                <span className="text-green-600 text-sm">{photo.improvement}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidratação */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Droplets className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-bold">Hidratação</h3>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between mb-2">
            <span>Meta diária: 2L</span>
            <span>{userProgress.hydrationLevel}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${userProgress.hydrationLevel}%` }}
            ></div>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm">
          Você está indo muito bem! Continue bebendo água para manter a pele hidratada.
        </p>
      </div>
    </div>
  )

  const renderMedals = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Suas Medalhas</h2>
      
      <div className="grid gap-4">
        {medals.map((medal, index) => (
          <div 
            key={index}
            className={`p-6 rounded-2xl border-2 ${
              medal.earned 
                ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300' 
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`text-4xl ${medal.earned ? '' : 'grayscale opacity-50'}`}>
                {medal.icon}
              </div>
              <div className="flex-1">
                <h3 className={`text-lg font-bold ${medal.earned ? 'text-yellow-800' : 'text-gray-500'}`}>
                  {medal.name}
                </h3>
                <p className={`text-sm ${medal.earned ? 'text-yellow-700' : 'text-gray-400'}`}>
                  {medal.description}
                </p>
              </div>
              {medal.earned && (
                <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Conquistada!
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
        <h3 className="text-lg font-bold text-green-900 mb-2">🎯 Próxima Medalha</h3>
        <p className="text-green-700">
          Complete mais 7 dias de alimentação saudável para conquistar a medalha "Pele Saudável"!
        </p>
      </div>
    </div>
  )

  if (currentView === 'landing') {
    return renderLanding()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              LazyBotox
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentView('landing')}
                className="text-gray-600 hover:text-green-600 transition-colors"
              >
                ← Voltar
              </button>
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium text-sm">
                {10 - freeTrialsUsed} testes grátis
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {currentView === 'app' && renderHome()}
        {currentView === 'progress' && renderProgress()}
        {currentView === 'medals' && renderMedals()}
      </main>

      {/* Bottom Navigation */}
      {currentView !== 'landing' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex justify-around py-2">
              {[
                { id: 'app', icon: Heart, label: 'Início' },
                { id: 'progress', icon: TrendingUp, label: 'Progresso' },
                { id: 'medals', icon: Medal, label: 'Medalhas' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                    currentView === item.id 
                      ? 'text-green-600 bg-green-50' 
                      : 'text-gray-600 hover:text-green-600'
                  }`}
                >
                  <item.icon className="w-6 h-6 mb-1" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Espaçamento para o bottom nav */}
      {currentView !== 'landing' && <div className="h-20"></div>}
    </div>
  )
}