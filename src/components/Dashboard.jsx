import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { 
  Activity, 
  BarChart3, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Plus, 
  TrendingUp,
  Zap
} from 'lucide-react'

const Dashboard = () => {
  const stats = [
    {
      title: 'الخدمات المربوطة',
      value: '8',
      description: 'من أصل 12 خدمة متاحة',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'المهام المؤتمتة',
      value: '24',
      description: 'تم تنفيذها هذا الشهر',
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'البيانات المزامنة',
      value: '1.2K',
      description: 'عنصر تم مزامنته',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'الوقت المُوفر',
      value: '45h',
      description: 'هذا الشهر',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]

  const recentActivities = [
    {
      id: 1,
      action: 'تم نشر منشور جديد على Instagram',
      service: 'Instagram',
      time: 'منذ 5 دقائق',
      status: 'success'
    },
    {
      id: 2,
      action: 'مزامنة الملفات مع Google Drive',
      service: 'Google Drive',
      time: 'منذ 15 دقيقة',
      status: 'success'
    },
    {
      id: 3,
      action: 'إرسال تقرير تحليلات أسبوعي',
      service: 'Gmail',
      time: 'منذ ساعة',
      status: 'success'
    },
    {
      id: 4,
      action: 'تحديث منتجات Shopify',
      service: 'Shopify',
      time: 'منذ 2 ساعة',
      status: 'pending'
    }
  ]

  const upcomingTasks = [
    {
      id: 1,
      task: 'نشر محتوى على وسائل التواصل',
      time: '2:00 PM',
      platforms: ['Facebook', 'Instagram', 'X']
    },
    {
      id: 2,
      task: 'نسخ احتياطي للملفات',
      time: '6:00 PM',
      platforms: ['Google Drive']
    },
    {
      id: 3,
      task: 'تقرير المبيعات الأسبوعي',
      time: 'غداً 9:00 AM',
      platforms: ['Shopify', 'Gmail']
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="transition-all duration-200 hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center">
                  <Activity className="w-5 h-5 ml-2" />
                  النشاطات الأخيرة
                </CardTitle>
                <CardDescription>آخر العمليات المنفذة</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                عرض الكل
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <div className="flex items-center mt-1">
                      <Badge variant="outline" className="text-xs">
                        {activity.service}
                      </Badge>
                      <span className="text-xs text-gray-500 mr-2">{activity.time}</span>
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' : 
                    activity.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 ml-2" />
                  المهام القادمة
                </CardTitle>
                <CardDescription>المهام المجدولة للتنفيذ</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 ml-2" />
                إضافة مهمة
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{task.task}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-blue-600 font-medium ml-2">{task.time}</span>
                      <div className="flex space-x-1">
                        {task.platforms.map((platform, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {platform}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    تشغيل الآن
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="w-5 h-5 ml-2" />
            إجراءات سريعة
          </CardTitle>
          <CardDescription>الإجراءات الأكثر استخداماً</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-20 flex-col space-y-2" variant="outline">
              <Plus className="w-6 h-6" />
              <span>نشر محتوى</span>
            </Button>
            <Button className="h-20 flex-col space-y-2" variant="outline">
              <Zap className="w-6 h-6" />
              <span>أتمتة جديدة</span>
            </Button>
            <Button className="h-20 flex-col space-y-2" variant="outline">
              <BarChart3 className="w-6 h-6" />
              <span>عرض التحليلات</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard
