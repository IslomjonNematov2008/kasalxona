import React from 'react';
import {
  Activity,
  Baby,
  Bone,
  Brain,
  Dna,
  Eye,
  HeartHandshake,
  HeartPulse,
  ScanLine,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface DepartmentIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export const DepartmentIcon: React.FC<DepartmentIconProps> = ({
  name,
  className = 'h-5 w-5',
  style,
}) => {
  switch (name) {
    case 'HeartPulse':
      return <HeartPulse className={className} style={style} />;
    case 'Brain':
      return <Brain className={className} style={style} />;
    case 'Baby':
      return <Baby className={className} style={style} />;
    case 'Sparkles':
      return <Sparkles className={className} style={style} />;
    case 'Eye':
      return <Eye className={className} style={style} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} style={style} />;
    case 'Bone':
      return <Bone className={className} style={style} />;
    case 'Scissors':
      return <Scissors className={className} style={style} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} style={style} />;
    case 'ScanLine':
      return <ScanLine className={className} style={style} />;
    case 'Activity':
      return <Activity className={className} style={style} />;
    case 'Dna':
      return <Dna className={className} style={style} />;
    default:
      return <Stethoscope className={className} style={style} />;
  }
};
