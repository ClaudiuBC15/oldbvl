import { useState, useEffect } from 'react';
import { baseUrl } from '../lib/base-url';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface FigmaNode {
  id: string;
  name: string;
  type: string;
  children?: FigmaNode[];
  backgroundColor?: { r: number; g: number; b: number; a: number };
  absoluteBoundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  fills?: any[];
  strokes?: any[];
  effects?: any[];
  characters?: string;
  style?: any;
}

interface FigmaFile {
  document: FigmaNode;
  name?: string;
  styles?: any;
  components?: any;
}

interface FigmaApiResponse {
  document?: FigmaNode;
  name?: string;
  error?: string;
}

export function FigmaImporter() {
  const [fileKey, setFileKey] = useState('T0C0YgqK92Qj3BxM7DBAVL');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [figmaData, setFigmaData] = useState<FigmaFile | null>(null);
  const [selectedNode, setSelectedNode] = useState<FigmaNode | null>(null);
  const [tokenSet, setTokenSet] = useState(false);

  const fetchFigmaFile = async () => {
    if (!fileKey) {
      setError('Te rog introdu un File Key Figma');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${baseUrl}/api/figma/${fileKey}`);
      const data = await response.json() as FigmaApiResponse;
      
      if (!response.ok) {
        if (response.status === 403) {
          throw new Error('❌ Token invalid sau fără permisiuni. Verifică dacă tokenul din .env este corect.');
        }
        if (response.status === 404) {
          throw new Error('❌ Fișierul Figma nu a fost găsit. Verifică dacă link-ul este corect și dacă ai acces la el.');
        }
        throw new Error(data.error || `Eroare: ${response.status}`);
      }
      
      if (data.document) {
        const fileData: FigmaFile = {
          document: data.document,
          name: data.name
        };
        setFigmaData(fileData);
        setTokenSet(true);
        setError(null);
        
        // Auto-select first canvas/page
        if (data.document.children?.[0]) {
          setSelectedNode(data.document.children[0]);
        }
      }
    } catch (err: any) {
      setError(err.message);
      console.error('Eroare Figma:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFigmaFile();
  }, []);

  const extractFileKey = (input: string): string => {
    // If it's already a file key
    if (!input.includes('/') && !input.includes('figma.com')) {
      return input;
    }
    
    // Extract from URL
    const match = input.match(/design\/([a-zA-Z0-9]+)/);
    if (match) {
      return match[1];
    }
    
    return input;
  };

  const handleLoadClick = () => {
    const extracted = extractFileKey(fileKey);
    setFileKey(extracted);
    fetchFigmaFile();
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (n: number) => {
      const hex = Math.round(n * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const renderNode = (node: FigmaNode, depth: number = 0): React.ReactElement | null => {
    if (!node) return null;

    const bgColor = node.backgroundColor 
      ? rgbToHex(node.backgroundColor.r, node.backgroundColor.g, node.backgroundColor.b)
      : 'transparent';

    const style: React.CSSProperties = {
      backgroundColor: bgColor !== 'transparent' ? bgColor : undefined,
      padding: depth === 0 ? '16px' : '8px',
      margin: '4px',
      border: '1px solid rgba(255,255,255,0.2)',
      borderRadius: '6px',
      minHeight: '40px',
    };

    if (node.absoluteBoundingBox && depth > 0) {
      const maxWidth = 800;
      const scale = node.absoluteBoundingBox.width > maxWidth ? maxWidth / node.absoluteBoundingBox.width : 1;
      style.width = node.absoluteBoundingBox.width * scale;
      style.minHeight = node.absoluteBoundingBox.height * scale;
    }

    // Handle text nodes
    if (node.type === 'TEXT' && node.characters) {
      return (
        <div key={node.id} style={style} title={node.name} className="text-white">
          <div className="text-xs text-gray-400 mb-1">{node.name}</div>
          <span>{node.characters}</span>
        </div>
      );
    }

    // Handle container nodes
    if (node.children && node.children.length > 0) {
      return (
        <div key={node.id} style={style} title={node.name}>
          <div className="text-xs text-gray-400 mb-2 font-mono">
            {node.type}: {node.name}
          </div>
          <div className="space-y-2">
            {node.children.map(child => renderNode(child, depth + 1))}
          </div>
        </div>
      );
    }

    // Handle leaf nodes (rectangles, etc)
    return (
      <div key={node.id} style={style} title={node.name}>
        <div className="text-xs text-gray-400 font-mono">
          {node.type}: {node.name}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Figma Importer 🎨
          </h1>
          <p className="text-gray-400">Importă design-uri din Figma - Super Simplu!</p>
        </div>

        {/* Status Card */}
        <Card className="mb-6 bg-gray-800 border-gray-700">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              {loading && (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                  <span className="text-gray-300">Se încarcă din Figma...</span>
                </>
              )}
              {tokenSet && !loading && (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">✅ Token Figma conectat!</span>
                </>
              )}
              {!tokenSet && !loading && !error && (
                <>
                  <div className="w-5 h-5 bg-yellow-400 rounded-full animate-pulse" />
                  <span className="text-yellow-300">Aștept să încarc fișierul...</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="mb-8 bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle>📄 Fișier Figma</CardTitle>
            <CardDescription>
              Pune link-ul complet din Figma sau doar File Key-ul
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="text"
                  value={fileKey}
                  onChange={(e) => setFileKey(e.target.value)}
                  placeholder="Ex: https://www.figma.com/design/T0C0YgqK92Qj3BxM7DBAVL/..."
                  className="flex-1 bg-gray-900 border-gray-600 text-white"
                />
                <Button
                  onClick={handleLoadClick}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 min-w-[140px]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Se încarcă...
                    </>
                  ) : (
                    '🚀 Încarcă'
                  )}
                </Button>
              </div>
              
              <div className="text-xs text-gray-500 bg-gray-900 p-3 rounded">
                <strong>💡 Exemplu de link:</strong><br />
                https://www.figma.com/design/<span className="text-blue-400">T0C0YgqK92Qj3BxM7DBAVL</span>/Driving-School-Website
              </div>
            </div>
          </CardContent>
        </Card>
        
        {error && (
          <Alert className="mb-8 bg-red-900/50 border-red-500">
            <AlertTitle className="text-red-200 text-lg">❌ Eroare</AlertTitle>
            <AlertDescription className="text-red-100">
              <p className="mb-3 text-base">{error}</p>
              <div className="text-sm space-y-3 bg-red-950/50 p-4 rounded mt-4">
                <p className="font-semibold text-base">🔧 Cum rezolv:</p>
                <ol className="list-decimal list-inside space-y-2 ml-2">
                  <li>Mergi în <strong>Figma → Click pe avatarul tău (sus dreapta) → Settings</strong></li>
                  <li>Scroll în jos până la <strong>"Personal access tokens"</strong></li>
                  <li>Click pe <strong>"Generate new token"</strong></li>
                  <li>Copiază tokenul (arată așa: <code className="text-yellow-300">figd_...</code>)</li>
                  <li>Verifică dacă în fișierul <code className="bg-red-900 px-2 py-1 rounded">.env</code> ai:</li>
                </ol>
                <pre className="bg-red-950 p-3 rounded mt-2 text-xs font-mono">
FIGMA_ACCESS_TOKEN="token-ul-tau-aici"
                </pre>
                <p className="text-yellow-300 mt-3">
                  ⚠️ <strong>Important:</strong> Fișierul Figma trebuie să fie accesibil cu tokenul tău (verifică permisiunile în Figma)
                </p>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {figmaData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1 bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle>📋 Pagini</CardTitle>
                <CardDescription>{figmaData.name || figmaData.document.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm text-gray-400 mb-3">
                    Total: {figmaData.document.children?.length || 0} pagini
                  </h3>
                  {figmaData.document.children?.map((page) => (
                    <button
                      key={page.id}
                      onClick={() => setSelectedNode(page)}
                      className={`block w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedNode?.id === page.id 
                          ? 'bg-blue-600 shadow-lg shadow-blue-500/50 transform scale-105' 
                          : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
                      }`}
                    >
                      <div className="font-medium">📄 {page.name}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {page.children?.length || 0} elemente
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle>👁️ Preview Design</CardTitle>
                {selectedNode && (
                  <CardDescription className="text-blue-300">
                    {selectedNode.name}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {selectedNode ? (
                  <div className="overflow-auto max-h-[600px] bg-gray-900 p-4 rounded-lg border border-gray-700">
                    {renderNode(selectedNode)}
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-12">
                    👈 Selectează o pagină din stânga
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {figmaData && selectedNode && (
          <Card className="mt-6 bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle>🔍 Date JSON</CardTitle>
              <CardDescription>Structura completă pentru {selectedNode.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-gray-900 p-4 rounded-lg overflow-auto max-h-96 text-xs border border-gray-700 font-mono">
                {JSON.stringify(selectedNode, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
