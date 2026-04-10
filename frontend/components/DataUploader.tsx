import React, { useRef, useState } from 'react';
import { UploadCloud, Loader2, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { uploadDataset } from '../lib/api';

interface DataUploaderProps {
  onUploadSuccess: () => void;
}

export default function DataUploader({ onUploadSuccess }: DataUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setSuccess(false);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const fileData = event.target?.result as string; 
        
        await uploadDataset({ 
          filename: file.name, 
          file_data: fileData 
        });

        setIsUploading(false);
        setSuccess(true);
        onUploadSuccess();

        // Reset success state
        setTimeout(() => setSuccess(false), 3000);
      } catch (err: any) {
        console.error("Upload failed", err);
        setIsUploading(false);
        setError(err.message || "Failed to upload dataset. Check format constraints.");
        
        // Clear error after some time
        setTimeout(() => setError(null), 5000);
      }
    };
    
    reader.onerror = () => {
      setIsUploading(false);
      setError("Failed to read file.");
    };

    // read as DataURL to convert to base64
    reader.readAsDataURL(file);
    
    // Clear the input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-3">
        {error && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-[10px] sm:text-xs font-bold animate-in fade-in slide-in-from-right-2">
            <AlertCircle size={14} className="shrink-0" />
            <span className="max-w-[150px] sm:max-w-none truncate">{error}</span>
            <button onClick={() => setError(null)} className="ml-1 hover:opacity-70 p-0.5">
              <X size={12} />
            </button>
          </div>
        )}
        
        <input 
          type="file"
          accept=".csv, .xls, .xlsx"
          className="hidden"
          ref={fileInputRef} 
          onChange={handleFileChange} 
        />
        
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading || success}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 shadow-sm
          ${success ? 'bg-badge-bg text-accent border border-accent/20' : 
            error ? 'bg-orange-50 text-orange-700 border border-orange-200 shadow-inner' :
            'bg-card-bg text-base-text/70 hover:bg-base-bg border border-base-text/20 hover:shadow'}`}
        >
          {isUploading ? (
            <Loader2 size={16} className="animate-spin text-accent"/>
          ) : success ? (
            <CheckCircle2 size={16} className="text-accent"/>
          ) : error ? (
            <AlertCircle size={16} className="text-orange-600"/>
          ) : (
            <UploadCloud size={16} className="text-accent"/>
          )}
          
          <span className="hidden sm:inline">
            {isUploading ? "Uploading..." : success ? "Loaded!" : error ? "Try Again" : "Upload Dataset"}
          </span>
        </button>
      </div>
    </div>
  );
}
