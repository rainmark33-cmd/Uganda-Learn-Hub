
import React from 'react';
import { Course } from '../types';
import { CATEGORY_INFO } from '../constants';
import { ChevronRight, Clock } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onClick: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  const info = CATEGORY_INFO[course.category];

  return (
    <div 
      onClick={() => onClick(course)}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm active:scale-[0.98] transition-all cursor-pointer group"
    >
      <div className="relative h-32 w-full overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${info.color}`}>
            {info.label}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 leading-tight mb-1 group-hover:text-yellow-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">
          {course.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <Clock className="w-3 h-3" />
            <span>{course.lessons.length} Lessons</span>
          </div>
          <div className="text-yellow-600 flex items-center gap-1 text-xs font-semibold">
            Learn <ChevronRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
