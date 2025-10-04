import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, Circle, Settings } from 'lucide-react'

const ServiceCard = ({ service, isConnected = false, onConnect, onConfigure }) => {
  const { name, nameAr, description, descriptionAr, icon: Icon, category, features } = service

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-105">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${service.bgColor || 'bg-gray-100'}`}>
              <Icon className={`w-6 h-6 ${service.iconColor || 'text-gray-600'}`} />
            </div>
            <div>
              <CardTitle className="text-lg">{nameAr}</CardTitle>
              <CardDescription className="text-sm text-gray-500">{name}</CardDescription>
            </div>
          </div>
          <div className="flex items-center">
            {isConnected ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <Circle className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
        <Badge variant={category === 'google' ? 'default' : category === 'social' ? 'secondary' : 'outline'} className="w-fit">
          {category === 'google' ? 'خدمات جوجل' : 
           category === 'social' ? 'وسائل التواصل' : 
           category === 'cms' ? 'إدارة المحتوى' : 
           category === 'ecommerce' ? 'التجارة الإلكترونية' : 'أخرى'}
        </Badge>
      </CardHeader>
      
      <CardContent className="pb-4">
        <p className="text-sm text-gray-600 mb-4">{descriptionAr}</p>
        
        {features && features.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900">الميزات الرئيسية:</h4>
            <ul className="text-xs text-gray-600 space-y-1">
              {features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center">
                  <div className="w-1 h-1 bg-blue-500 rounded-full ml-2"></div>
                  {feature}
                </li>
              ))}
              {features.length > 3 && (
                <li className="text-blue-600">+{features.length - 3} ميزة أخرى</li>
              )}
            </ul>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-4 border-t">
        <div className="flex w-full space-x-2">
          {isConnected ? (
            <>
              <Button variant="outline" size="sm" className="flex-1" onClick={onConfigure}>
                <Settings className="w-4 h-4 ml-2" />
                إعدادات
              </Button>
              <Button variant="destructive" size="sm" className="flex-1">
                قطع الاتصال
              </Button>
            </>
          ) : (
            <Button className="w-full" size="sm" onClick={onConnect}>
              ربط الخدمة
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}

export default ServiceCard
