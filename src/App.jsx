import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ServicesGrid from './components/ServicesGrid'
import { Button } from '@/components/ui/button.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  LayoutDashboard, 
  Puzzle, 
  BarChart3, 
  Zap,
  Settings,
  HelpCircle
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit lg:grid-cols-4 mb-8">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">لوحة التحكم</span>
            </TabsTrigger>
            <TabsTrigger value="integrations" className="flex items-center space-x-2">
              <Puzzle className="w-4 h-4" />
              <span className="hidden sm:inline">التكاملات</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">التحليلات</span>
            </TabsTrigger>
            <TabsTrigger value="automation" className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">الأتمتة</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">مرحباً بك في منصة ربط الخدمات</h1>
                <p className="text-gray-600 mt-2">إدارة جميع خدماتك ومنصاتك من مكان واحد</p>
              </div>
            </div>
            <Dashboard />
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <ServicesGrid />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">التحليلات والتقارير</h2>
              <p className="text-gray-600 mb-6">عرض تحليلات شاملة لجميع خدماتك المربوطة</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">تحليلات وسائل التواصل</h3>
                  <p className="text-gray-600 text-sm">معدلات التفاعل والوصول عبر جميع المنصات</p>
                  <Button className="w-full mt-4" variant="outline">قريباً</Button>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">تحليلات المحتوى</h3>
                  <p className="text-gray-600 text-sm">أداء المحتوى وإحصائيات المشاهدة</p>
                  <Button className="w-full mt-4" variant="outline">قريباً</Button>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">تحليلات التجارة الإلكترونية</h3>
                  <p className="text-gray-600 text-sm">المبيعات والعملاء والمنتجات</p>
                  <Button className="w-full mt-4" variant="outline">قريباً</Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="automation" className="space-y-6">
            <div className="text-center py-12">
              <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">أتمتة المهام</h2>
              <p className="text-gray-600 mb-6">إنشاء وإدارة المهام المؤتمتة بين خدماتك</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">أتمتة النشر</h3>
                  <p className="text-gray-600 text-sm mb-4">نشر المحتوى تلقائياً على منصات متعددة</p>
                  <Button className="w-full" variant="outline">إنشاء أتمتة</Button>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">مزامنة البيانات</h3>
                  <p className="text-gray-600 text-sm mb-4">مزامنة البيانات بين الخدمات المختلفة</p>
                  <Button className="w-full" variant="outline">إنشاء أتمتة</Button>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">التقارير التلقائية</h3>
                  <p className="text-gray-600 text-sm mb-4">إرسال تقارير دورية عبر البريد الإلكتروني</p>
                  <Button className="w-full" variant="outline">إنشاء أتمتة</Button>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">النسخ الاحتياطي</h3>
                  <p className="text-gray-600 text-sm mb-4">نسخ احتياطي تلقائي للملفات والبيانات</p>
                  <Button className="w-full" variant="outline">إنشاء أتمتة</Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <p className="text-gray-600">© 2024 منصة ربط الخدمات. جميع الحقوق محفوظة.</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <HelpCircle className="w-4 h-4 ml-2" />
                المساعدة
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4 ml-2" />
                الإعدادات
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
