import { useState } from 'react'
import ServiceCard from './ServiceCard'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Search, 
  Filter,
  Calendar,
  HardDrive,
  Mail,
  Youtube,
  BarChart3,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Globe,
  ShoppingCart
} from 'lucide-react'

const ServicesGrid = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const services = [
    // Google Services
    {
      id: 'google-drive',
      name: 'Google Drive',
      nameAr: 'جوجل درايف',
      description: 'Cloud storage and file management',
      descriptionAr: 'تخزين سحابي وإدارة الملفات',
      icon: HardDrive,
      category: 'google',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      features: ['تحميل وتنزيل الملفات', 'إدارة المجلدات', 'تتبع التغييرات', 'إدارة الأذونات']
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      nameAr: 'جوجل كالندر',
      description: 'Calendar and event management',
      descriptionAr: 'إدارة التقويم والأحداث',
      icon: Calendar,
      category: 'google',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      features: ['إدارة الأحداث', 'إدارة التقويمات', 'الإعدادات الشخصية', 'التحكم في الوصول']
    },
    {
      id: 'gmail',
      name: 'Gmail',
      nameAr: 'جيميل',
      description: 'Email management and communication',
      descriptionAr: 'إدارة البريد الإلكتروني والتواصل',
      icon: Mail,
      category: 'google',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      features: ['إدارة الرسائل', 'إدارة المحادثات', 'التصنيفات', 'البحث والفلترة']
    },
    {
      id: 'youtube',
      name: 'YouTube',
      nameAr: 'يوتيوب',
      description: 'Video content management',
      descriptionAr: 'إدارة محتوى الفيديو',
      icon: Youtube,
      category: 'google',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      features: ['إدارة الفيديوهات', 'قوائم التشغيل', 'إدارة القناة', 'البحث عن المحتوى']
    },
    {
      id: 'google-analytics',
      name: 'Google Analytics',
      nameAr: 'جوجل أناليتكس',
      description: 'Web analytics and reporting',
      descriptionAr: 'تحليلات الويب والتقارير',
      icon: BarChart3,
      category: 'google',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      features: ['إنشاء التقارير', 'التقارير المجمعة', 'البيانات الوصفية', 'تقارير الوقت الفعلي']
    },
    
    // Social Media Services
    {
      id: 'facebook',
      name: 'Facebook',
      nameAr: 'فيسبوك',
      description: 'Social media management',
      descriptionAr: 'إدارة وسائل التواصل الاجتماعي',
      icon: Facebook,
      category: 'social',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      features: ['نشر المحتوى', 'إدارة الصفحات', 'إدارة الإعلانات', 'تحليل التفاعل']
    },
    {
      id: 'instagram',
      name: 'Instagram',
      nameAr: 'إنستغرام',
      description: 'Photo and video sharing',
      descriptionAr: 'مشاركة الصور والفيديوهات',
      icon: Instagram,
      category: 'social',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600',
      features: ['نشر المحتوى', 'إدارة التعليقات', 'الرؤى والتحليلات', 'البحث عن الهاشتاجات']
    },
    {
      id: 'twitter',
      name: 'X (Twitter)',
      nameAr: 'إكس (تويتر)',
      description: 'Microblogging and social networking',
      descriptionAr: 'التدوين المصغر والشبكات الاجتماعية',
      icon: Twitter,
      category: 'social',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-900',
      features: ['إدارة التغريدات', 'الرسائل المباشرة', 'إدارة القوائم', 'البحث والتحليل']
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      nameAr: 'لينكد إن',
      description: 'Professional networking',
      descriptionAr: 'الشبكات المهنية',
      icon: Linkedin,
      category: 'social',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-700',
      features: ['إدارة الملف المهني', 'نشر المحتوى المهني', 'إدارة الاتصالات', 'تحليل الأداء']
    },
    
    // CMS Services
    {
      id: 'wordpress',
      name: 'WordPress',
      nameAr: 'ووردبريس',
      description: 'Content management system',
      descriptionAr: 'نظام إدارة المحتوى',
      icon: Globe,
      category: 'cms',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      features: ['إدارة المحتوى', 'إدارة الوسائط', 'إدارة المستخدمين', 'إدارة الإعدادات']
    },
    
    // E-commerce Services
    {
      id: 'shopify',
      name: 'Shopify',
      nameAr: 'شوبيفاي',
      description: 'E-commerce platform',
      descriptionAr: 'منصة التجارة الإلكترونية',
      icon: ShoppingCart,
      category: 'ecommerce',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      features: ['إدارة المنتجات', 'إدارة الطلبات', 'إدارة العملاء', 'إدارة المخزون']
    }
  ]

  const categories = [
    { id: 'all', name: 'جميع الخدمات', count: services.length },
    { id: 'google', name: 'خدمات جوجل', count: services.filter(s => s.category === 'google').length },
    { id: 'social', name: 'وسائل التواصل', count: services.filter(s => s.category === 'social').length },
    { id: 'cms', name: 'إدارة المحتوى', count: services.filter(s => s.category === 'cms').length },
    { id: 'ecommerce', name: 'التجارة الإلكترونية', count: services.filter(s => s.category === 'ecommerce').length }
  ]

  const filteredServices = services.filter(service => {
    const matchesSearch = service.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const connectedServices = ['google-drive', 'gmail', 'facebook', 'instagram'] // Mock connected services

  const handleConnect = (serviceId) => {
    console.log('Connecting to service:', serviceId)
    // Here you would implement the actual connection logic
  }

  const handleConfigure = (serviceId) => {
    console.log('Configuring service:', serviceId)
    // Here you would implement the configuration logic
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">الخدمات المتاحة</h2>
          <p className="text-gray-600">اربط حساباتك وخدماتك المفضلة</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="البحث عن خدمة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 w-64"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 ml-2" />
            فلترة
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Badge
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            className="cursor-pointer px-3 py-1 text-sm"
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name} ({category.count})
          </Badge>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isConnected={connectedServices.includes(service.id)}
            onConnect={() => handleConnect(service.id)}
            onConfigure={() => handleConfigure(service.id)}
          />
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">لم يتم العثور على خدمات</h3>
          <p className="text-gray-600">جرب تغيير مصطلح البحث أو الفلتر</p>
        </div>
      )}
    </div>
  )
}

export default ServicesGrid
