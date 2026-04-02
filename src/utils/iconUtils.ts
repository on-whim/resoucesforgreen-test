import * as Icons from 'lucide-react';

export const getIconByName = (iconName: string) => {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    Bot: Icons.Bot,
    Code: Icons.Code,
    Palette: Icons.Palette,
    Zap: Icons.Zap,
    BookOpen: Icons.BookOpen,
    FolderOpen: Icons.FolderOpen,
    Star: Icons.Star,
    Heart: Icons.Heart,
    Settings: Icons.Settings,
    Globe: Icons.Globe,
    FileText: Icons.FileText,
    MessageCircle: Icons.MessageCircle,
    Github: Icons.Github,
    Figma: Icons.Figma,
    Database: Icons.Database,
    Users: Icons.Users,
    Shield: Icons.Shield,
    Rocket: Icons.Rocket,
    Cloud: Icons.Cloud,
    Terminal: Icons.Terminal,
    Layout: Icons.Layout,
    Camera: Icons.Camera,
    Music: Icons.Music,
    Video: Icons.Video,
    Image: Icons.Image,
    File: Icons.File,
    Link: Icons.Link,
    Mail: Icons.Mail,
    Phone: Icons.Phone,
    MapPin: Icons.MapPin,
    Calendar: Icons.Calendar,
    Clock: Icons.Clock,
    Search: Icons.Search,
    Filter: Icons.Filter,
    BarChart: Icons.BarChart,
    PieChart: Icons.PieChart,
    TrendingUp: Icons.TrendingUp,
    TrendingDown: Icons.TrendingDown,
  };

  return icons[iconName] || Icons.FolderOpen;
};

export const availableIcons = [
  'Bot', 'Code', 'Palette', 'Zap', 'BookOpen', 'FolderOpen',
  'Star', 'Heart', 'Settings', 'Globe', 'FileText', 'MessageCircle',
  'Database', 'Users', 'Shield', 'Rocket', 'Cloud', 'Terminal',
  'Layout', 'Camera', 'Music', 'Video', 'Image', 'File', 'Link',
  'Mail', 'Phone', 'MapPin', 'Calendar', 'Clock', 'Search',
  'Filter', 'BarChart', 'PieChart', 'TrendingUp', 'TrendingDown'
];
