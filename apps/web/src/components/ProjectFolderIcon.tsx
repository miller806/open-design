import { WorkspaceMark } from './WorkspaceMark';

export function ProjectFolderIcon({ size, className }: { size: number; className?: string }) {
  return <WorkspaceMark name="folder" size={size} className={className} />;
}
