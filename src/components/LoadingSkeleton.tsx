import { Skeleton } from "./ui/skeleton";

function WeatherSkeleton() {
    return (
        <div className="space-y-6">         {/* 垂直间距：6个单位 */}
            <div className="grid gap-6">      {/* 网格布局，间距6 */}
                <Skeleton className="h-[300px] w-full rounded-lg" />  {/* 全宽高300px，圆角 */}
                <Skeleton className="h-[300px] w-full rounded-lg" />
                <div className="grid gap-6 md:grid-cols-2">  {/* 响应式网格：小屏单列，中屏双列 */}
                    <Skeleton className="h-[300px] w-full rounded-lg" />
                    <Skeleton className="h-[300px] w-full rounded-lg" />
                </div>
            </div>
        </div>
    );
}

export default WeatherSkeleton;