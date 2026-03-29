'use client';
import { quickStartViewerPlugins, RichContent, RicosViewer } from '@wix/ricos';
import '@wix/ricos/css/all-plugins-viewer.css';

const plugins = quickStartViewerPlugins();

export default function RichContentViewer({
  content,
}: {
  content: RichContent;
}) {
  return <RicosViewer content={content} plugins={plugins} />;
}
