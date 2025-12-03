
import React, { useState, useCallback } from 'react';
import { Copy, Wand2, RotateCcw, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { enhancePrompt } from '@/utils/promptEnhancer';

const Index = () => {
  const [inputPrompt, setInputPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);

  const examplePrompts = [
    "Write a story",
    "Explain quantum physics",
    "Create a marketing plan",
    "Help me learn Spanish",
    "Design a logo"
  ];

  const handleEnhance = useCallback(async () => {
    if (!inputPrompt.trim()) {
      toast.error('Please enter a prompt to enhance');
      return;
    }

    setIsEnhancing(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      try {
        const enhanced = enhancePrompt(inputPrompt);
        setEnhancedPrompt(enhanced);
        toast.success('Prompt enhanced successfully!');
      } catch (error) {
        toast.error('Failed to enhance prompt. Please try again.');
        console.error('Enhancement error:', error);
      } finally {
        setIsEnhancing(false);
      }
    }, 1200);
  }, [inputPrompt]);

  const handleCopy = useCallback(async () => {
    if (!enhancedPrompt) {
      toast.error('No enhanced prompt to copy');
      return;
    }

    try {
      await navigator.clipboard.writeText(enhancedPrompt);
      toast.success('Enhanced prompt copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  }, [enhancedPrompt]);

  const handleReset = useCallback(() => {
    setInputPrompt('');
    setEnhancedPrompt('');
  }, []);

  const handleExampleClick = useCallback((example: string) => {
    setInputPrompt(example);
    setEnhancedPrompt('');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
              <Wand2 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Prompt Enhancer
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform your basic prompts into detailed, optimized instructions for better AI responses
          </p>
        </div>

        {/* Example Prompts */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">Try these examples:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((example, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer hover:bg-blue-100 transition-colors px-3 py-1"
                onClick={() => handleExampleClick(example)}
              >
                {example}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                Original Prompt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Textarea
                  placeholder="Enter your prompt here... (e.g., 'Write a story')"
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  className="min-h-[200px] resize-none border-gray-200 focus:border-blue-400 transition-colors"
                />
                <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                  {inputPrompt.length} characters
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  onClick={handleEnhance}
                  disabled={isEnhancing || !inputPrompt.trim()}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                >
                  {isEnhancing ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4 mr-2" />
                      Enhance Prompt
                    </>
                  )}
                </Button>
                
                <Button
                  onClick={handleReset}
                  variant="outline"
                  disabled={!inputPrompt && !enhancedPrompt}
                  className="hover:bg-gray-50"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Output Section */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Enhanced Prompt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Textarea
                  placeholder="Your enhanced prompt will appear here..."
                  value={enhancedPrompt}
                  readOnly
                  className="min-h-[200px] resize-none bg-gray-50/50 border-gray-200 cursor-default"
                />
                {enhancedPrompt && (
                  <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                    {enhancedPrompt.length} characters
                  </div>
                )}
              </div>
              
              <Button
                onClick={handleCopy}
                disabled={!enhancedPrompt}
                variant="outline"
                className="w-full hover:bg-green-50 hover:border-green-300 transition-all duration-200 disabled:opacity-50"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy Enhanced Prompt
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: "🎯",
              title: "Clarity & Specificity",
              description: "Removes ambiguity and adds precise details"
            },
            {
              icon: "📝",
              title: "Format Specification",
              description: "Defines output structure and organization"
            },
            {
              icon: "🎨",
              title: "Tone & Style",
              description: "Sets appropriate voice and writing style"
            },
            {
              icon: "💡",
              title: "Context & Examples",
              description: "Provides background and sample outputs"
            }
          ].map((feature, index) => (
            <Card key={index} className="border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-200">
              <CardContent className="pt-6 text-center">
                <div className="text-2xl mb-2">{feature.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
