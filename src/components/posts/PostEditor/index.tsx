'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Toolbar } from './Toolbar';
import './PostEditor.css';

interface PostEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  editable?: boolean;
}

export function PostEditor({
  content,
  onChange,
  placeholder = 'Start writing your post...',
  editable = true,
}: PostEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // Disable link in StarterKit to avoid duplicate
        link: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
    ],
    content,
    editable,
    // Avoid hydration mismatches in Next.js by deferring initial render to client
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none min-h-[300px] max-w-none',
      },
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className="border-2 border-gray-300 dark:border-gray-600 rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm">
      {editable && <Toolbar editor={editor} />}
      <div className="p-6 min-h-[400px]">
        <EditorContent editor={editor} placeholder={placeholder} />
      </div>
    </div>
  );
}
