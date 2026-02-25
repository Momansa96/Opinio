'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Plus,
  BarChart3,
} from 'lucide-react';

const PAGE_META: Record<string, { title: string; description: string; icon: React.ElementType }> = {
  '/admin/dashboard': {
    title: 'Dashboard',
    description: 'Vue d\'ensemble de vos sondages',
    icon: LayoutDashboard,
  },
  '/admin/surveys/new': {
    title: 'Nouveau sondage',
    description: 'Créez un sondage en quelques minutes',
    icon: Plus,
  },
};

interface AdminHeaderProps {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
}

export function AdminHeader({ title, description, actions }: AdminHeaderProps) {
  const pathname = usePathname();

  // Check if this is a survey results page
  const isSurveyResults = pathname.startsWith('/admin/surveys/') && pathname !== '/admin/surveys/new';
  const meta = PAGE_META[pathname] || (isSurveyResults
    ? { title: title || 'Résultats', description: description || 'Détails du sondage', icon: BarChart3 }
    : { title: title || 'Admin', description: description || '', icon: LayoutDashboard });

  const Icon = meta.icon;
  const displayTitle = title || meta.title;
  const displayDescription = description || meta.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">{displayTitle}</h1>
          {displayDescription && (
            <p className="text-sm text-gray-500">{displayDescription}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-2">
          {actions}
        </div>
      )}
    </motion.div>
  );
}
