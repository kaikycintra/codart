import React, { useState, useCallback } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';

type FileSystem = {
  [fileName: string]: string;
};

const initialFiles: FileSystem = {
  'sketch.js': `function setup() {\n  createCanvas(400, 400);\n}\n\nfunction draw() {\n  background(220);\n  circle(mouseX, mouseY, 50);\n}`,
  'style.css': `html, body {\n  margin: 0;\n  padding: 0;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n}\ncanvas {\n  display: block;\n}`,
};

function App() {
  const [files, setFiles] = useState<FileSystem>(initialFiles);
  const [activeFile, setActiveFile] = useState<string>('sketch.js');
  const [srcDoc, setSrcDoc] = useState<string>('');

  const onChange = useCallback((val: string) => {
    setFiles((prev) => ({ ...prev, [activeFile]: val }));
  }, [activeFile]);

  const handleRun = () => {
    let jsFiles = '';
    let cssFiles = '';

    const fileEntries = Object.entries(files);

    fileEntries.sort((a, b) => {
      if (a[0] === 'sketch.js') return 1;  
      if (b[0] === 'sketch.js') return -1; 
      return 0;
    });

    fileEntries.forEach(([name, content]) => {
      if (name.endsWith('.js')) {
        jsFiles += `\n<!-- Injecting ${name} -->\n<script>\n${content}\n</script>\n`;
      } else if (name.endsWith('.css')) {
        cssFiles += `\n<!-- Injecting ${name} -->\n<style>\n${content}\n</style>\n`;
      }
    });

    const compiledHTML = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
          ${cssFiles}
        </head>
        <body>
          <main></main>
          ${jsFiles}
        </body>
      </html>
    `;

    setSrcDoc(compiledHTML);
  };

  const handleAddFile = () => {
    const fileName = prompt('Enter file name (e.g., particle.js):');
    if (fileName && !files[fileName]) {
      setFiles((prev) => ({ ...prev, [fileName]: '' }));
      setActiveFile(fileName);
    }
  };

  const handleDeleteFile = (e: React.MouseEvent, fileName: string) => {    
    if (fileName === 'sketch.js') {
      alert('You cannot delete the main sketch.js file.');
      return;
    }

    if (window.confirm(`Are you sure you want to delete ${fileName}?`)) {
      setFiles((prev) => {
        const newFiles = { ...prev };
        delete newFiles[fileName];
        return newFiles;
      });

      if (activeFile === fileName) {
        setActiveFile('sketch.js');
      }
    }
  };

  return (
    <>
    <title>Editor</title>
    <div style={{ display: 'flex', height: '100vh', width: '100vw', fontFamily: 'sans-serif' }}>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '1px solid #ccc' }}>
        
        <div style={{ display: 'flex', backgroundColor: '#f5f5f5', padding: '10px', gap: '10px', overflowX: 'auto', borderBottom: '1px solid #ccc' }}>
          {Object.keys(files).map((fileName) => (
            // Changed from a button to a div to hold both the title and the delete button
            <div
              key={fileName}
              onClick={() => setActiveFile(fileName)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '5px 10px',
                backgroundColor: activeFile === fileName ? '#fff' : '#e0e0e0',
                border: '1px solid #ccc',
                borderBottom: activeFile === fileName ? '2px solid blue' : '1px solid #ccc',
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              <span>{fileName}</span>
              
              {/* Only show the delete button if it's NOT sketch.js */}
              {fileName !== 'sketch.js' && (
                <button
                  onClick={(e) => handleDeleteFile(e, fileName)}
                  style={{
                    marginLeft: '8px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#888',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    padding: '0 4px',
                  }}
                  title="Delete file"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button onClick={handleAddFile} style={{ padding: '5px 10px', cursor: 'pointer' }}>
            + Add File
          </button>
          
          <div style={{ flex: 1 }} />
          
          <button 
            onClick={handleRun} 
            style={{ padding: '5px 20px', backgroundColor: '#e91e63', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
          >
            ▶ Run Sketch
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <CodeMirror 
            value={files[activeFile]} 
            height="100%" 
            // Note: If you edit CSS files, they will use JS syntax highlighting here. 
            // See follow-up below for how to handle multiple languages.
            extensions={[javascript({ jsx: false })]} 
            onChange={onChange} 
          />
        </div>
      </div>

      <div style={{ flex: 1, backgroundColor: '#fff' }}>
        <iframe
          title="p5-preview"
          srcDoc={srcDoc}
          style={{ width: '100%', height: '100%', border: 'none' }}
          sandbox="allow-scripts allow-modals" 
        />
      </div>

    </div>
  </>
  );
}

export default App;