import { Button } from '@/components/ui/button.jsx'
import { Globe, Settings, User } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">منصة ربط الخدمات</h1>
              <p className="text-sm text-gray-500">Platform Integration Hub</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              لوحة التحكم
            </a>
            <a href="#integrations" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              التكاملات
            </a>
            <a href="#analytics" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              التحليلات
            </a>
            <a href="#automation" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              الأتمتة
            </a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4 ml-2" />
              الإعدادات
            </Button>
            <Button variant="outline" size="sm">
              <User className="w-4 h-4 ml-2" />
              الملف الشخصي
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
