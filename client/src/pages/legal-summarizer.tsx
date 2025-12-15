import { useState } from "react";
import { 
  Upload, 
  FileText, 
  MessageSquare, 
  Scale, 
  Search, 
  ChevronRight, 
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

export default function LegalSummarizer() {
  const [isProcessed, setIsProcessed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState("summary");
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: "I've analyzed the 'Service_Agreement_v2.pdf'. You can ask me about specific clauses, termination rights, or liability limitations." }
  ]);
  const [query, setQuery] = useState("");

  const handleUpload = () => {
    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsProcessed(true);
    }, 2000);
  };

  const handleSend = () => {
    if (!query.trim()) return;
    const newMessages = [...messages, { role: 'user' as const, content: query }];
    setMessages(newMessages);
    setQuery("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'ai', 
        content: "Based on Section 4.2 (Termination), either party may terminate this agreement with 30 days written notice. Immediate termination is permitted for material breach not cured within 10 days." 
      }]);
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border">
        <div className="p-6 flex items-center gap-3">
          <div className="h-8 w-8 bg-white/10 rounded-lg flex items-center justify-center">
            <Scale className="h-5 w-5 text-white" />
          </div>
          <span className="font-serif text-lg font-bold tracking-tight">Lex<span className="text-blue-400">AI</span></span>
        </div>

        <div className="px-4 mb-6">
          <Button onClick={handleUpload} variant="secondary" className="w-full justify-start gap-2 shadow-none border-0 bg-white/10 hover:bg-white/20 text-white">
            <Upload className="h-4 w-4" />
            Upload New PDF
          </Button>
        </div>

        <ScrollArea className="flex-1 px-4">
          <div className="space-y-6">
            <div>
              <h3 className="text-xs uppercase tracking-wider text-sidebar-foreground/50 font-semibold mb-3">Recent Documents</h3>
              <div className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground/80 hover:text-white hover:bg-white/5 h-auto py-2">
                  <FileText className="h-4 w-4 shrink-0 opacity-70" />
                  <div className="text-left overflow-hidden">
                    <div className="truncate text-sm">Service_Agreement_v2.pdf</div>
                    <div className="text-xs opacity-50">Just now</div>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground/80 hover:text-white hover:bg-white/5 h-auto py-2">
                  <FileText className="h-4 w-4 shrink-0 opacity-70" />
                  <div className="text-left overflow-hidden">
                    <div className="truncate text-sm">NDA_Mutual.pdf</div>
                    <div className="text-xs opacity-50">2 hours ago</div>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground/80 hover:text-white hover:bg-white/5 h-auto py-2">
                  <FileText className="h-4 w-4 shrink-0 opacity-70" />
                  <div className="text-left overflow-hidden">
                    <div className="truncate text-sm">Employment_Contract.pdf</div>
                    <div className="text-xs opacity-50">Yesterday</div>
                  </div>
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs uppercase tracking-wider text-sidebar-foreground/50 font-semibold mb-3">Saved Summaries</h3>
              <div className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground/80 hover:text-white hover:bg-white/5">
                  <Badge variant="outline" className="h-1.5 w-1.5 rounded-full p-0 border-orange-500 bg-orange-500/20" />
                  <span className="truncate">Merger Draft V1</span>
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
            <div className="flex-1 overflow-hidden">
              <div className="truncate text-sm font-medium">Senior Counsel</div>
              <div className="truncate text-xs opacity-50">Pro Plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b bg-background flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="font-serif text-xl font-semibold text-foreground">Service_Agreement_v2.pdf</h1>
            <Badge variant="secondary" className="text-xs font-normal bg-green-100 text-green-800 hover:bg-green-100 border-green-200">
              Processed
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Search className="h-4 w-4" />
              Search in Doc
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Workspace */}
        <div className="flex-1 overflow-hidden">
          {!isProcessed && !isProcessing && (
             <div className="h-full flex flex-col items-center justify-center p-10 text-center bg-gray-50/50">
               <div 
                 onClick={handleUpload}
                 className="group cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-12 max-w-lg w-full hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-300"
               >
                 <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                   <Upload className="h-8 w-8" />
                 </div>
                 <h2 className="font-serif text-2xl font-semibold mb-2 text-gray-900">Upload Legal Document</h2>
                 <p className="text-gray-500 mb-6">Drag and drop your PDF here, or click to browse. We support contracts, NDAs, and court filings.</p>
                 <Button className="bg-blue-600 hover:bg-blue-700">Select File</Button>
               </div>
             </div>
          )}

          {isProcessing && (
            <div className="h-full flex flex-col items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
                <p className="font-medium text-gray-600 animate-pulse">Analyzing clauses and extracting entities...</p>
              </div>
            </div>
          )}

          {isProcessed && (
            <ResizablePanelGroup direction="horizontal" className="h-full">
              {/* Left Panel: Summary & Preview */}
              <ResizablePanel defaultSize={60} minSize={30}>
                <div className="h-full flex flex-col bg-gray-50/50">
                  <div className="p-2 border-b flex gap-2 bg-background">
                    <Button 
                      variant={activeTab === 'summary' ? "secondary" : "ghost"} 
                      size="sm" 
                      onClick={() => setActiveTab('summary')}
                      className="text-xs"
                    >
                      Executive Summary
                    </Button>
                    <Button 
                      variant={activeTab === 'preview' ? "secondary" : "ghost"} 
                      size="sm" 
                      onClick={() => setActiveTab('preview')}
                      className="text-xs"
                    >
                      Original PDF
                    </Button>
                    <Button 
                      variant={activeTab === 'risks' ? "secondary" : "ghost"} 
                      size="sm" 
                      onClick={() => setActiveTab('risks')}
                      className="text-xs text-amber-700 hover:text-amber-800 hover:bg-amber-50"
                    >
                      Risk Analysis
                    </Button>
                  </div>

                  <ScrollArea className="flex-1 p-8">
                    {activeTab === 'summary' && (
                      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <section>
                          <h2 className="font-serif text-2xl font-bold mb-4 flex items-center gap-2">
                            <FileText className="h-6 w-6 text-blue-600" />
                            Document Overview
                          </h2>
                          <Card>
                            <CardContent className="pt-6">
                              <p className="text-gray-600 leading-relaxed">
                                This is a <strong>Service Level Agreement (SLA)</strong> between <strong>TechCorp Solutions</strong> (Provider) and <strong>Global Innovations Inc.</strong> (Client). The agreement outlines the provision of cloud infrastructure management services, effective from <strong>January 1, 2024</strong>, for a term of <strong>24 months</strong>.
                              </p>
                            </CardContent>
                          </Card>
                        </section>

                        <div className="grid grid-cols-2 gap-4">
                          <Card>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm font-medium text-gray-500">Contract Value</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="text-2xl font-serif font-bold">$12,500 <span className="text-sm font-sans font-normal text-gray-500">/ month</span></div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm font-medium text-gray-500">Renewal</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="text-xl font-medium flex items-center gap-2">
                                Automatic
                                <Badge variant="outline" className="font-normal text-xs">12 months</Badge>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        <section>
                          <h3 className="font-serif text-lg font-semibold mb-3 text-gray-800">Key Clauses</h3>
                          <div className="space-y-3">
                            {[
                              { title: "Scope of Services", desc: "Includes 24/7 monitoring, patch management, and quarterly security audits." },
                              { title: "Payment Terms", desc: "Net 30 days from invoice date. Late fee of 1.5% per month applies." },
                              { title: "Confidentiality", desc: "Mutual non-disclosure obligations for 5 years post-termination." }
                            ].map((item, i) => (
                              <div key={i} className="flex gap-4 p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                                <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                <div>
                                  <h4 className="font-medium text-gray-900">{item.title}</h4>
                                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>

                        <section>
                          <h3 className="font-serif text-lg font-semibold mb-3 text-gray-800 flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-amber-500" />
                            Critical Attention Needed
                          </h3>
                          <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 text-sm text-amber-900">
                            <strong>Termination Clause (Sec 9.1):</strong> The Provider requires 90 days notice for termination for convenience, which is longer than the industry standard of 30 days.
                          </div>
                        </section>
                      </div>
                    )}

                    {activeTab === 'risks' && (
                       <div className="max-w-3xl mx-auto space-y-6">
                         <h2 className="font-serif text-2xl font-bold mb-6">Risk Assessment</h2>
                         <div className="space-y-4">
                           <Card className="border-l-4 border-l-red-500">
                             <CardHeader>
                               <CardTitle className="flex items-center justify-between">
                                 Unlimited Liability
                                 <Badge variant="destructive">High Risk</Badge>
                               </CardTitle>
                             </CardHeader>
                             <CardContent>
                               <p className="text-sm text-gray-600">Clause 12.3 does not cap liability for data breaches, potentially exposing the Client to unlimited damages.</p>
                             </CardContent>
                           </Card>
                           <Card className="border-l-4 border-l-orange-500">
                             <CardHeader>
                               <CardTitle className="flex items-center justify-between">
                                 Jurisdiction
                                 <Badge className="bg-orange-500 hover:bg-orange-600">Medium Risk</Badge>
                               </CardTitle>
                             </CardHeader>
                             <CardContent>
                               <p className="text-sm text-gray-600">Governing law is set to Singapore, which may increase legal costs for US-based enforcement.</p>
                             </CardContent>
                           </Card>
                         </div>
                       </div>
                    )}
                  </ScrollArea>
                </div>
              </ResizablePanel>
              
              <ResizableHandle />

              {/* Right Panel: Chat / RAG */}
              <ResizablePanel defaultSize={40} minSize={20}>
                <div className="h-full flex flex-col bg-white">
                  <div className="p-4 border-b bg-gray-50/50">
                    <h2 className="font-semibold flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                      Legal Assistant
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">Ask questions about the uploaded document.</p>
                  </div>

                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`
                            max-w-[85%] rounded-2xl px-4 py-3 text-sm
                            ${msg.role === 'user' 
                              ? 'bg-blue-600 text-white rounded-tr-sm' 
                              : 'bg-gray-100 text-gray-800 rounded-tl-sm'}
                          `}>
                            {msg.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <div className="p-4 border-t">
                    <div className="relative">
                      <Textarea 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Ask about termination, indemnity, or payment..."
                        className="pr-12 resize-none min-h-[80px] bg-gray-50 border-gray-200 focus-visible:ring-blue-500"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                          }
                        }}
                      />
                      <Button 
                        size="icon" 
                        className="absolute bottom-2 right-2 h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-700"
                        onClick={handleSend}
                        disabled={!query.trim()}
                      >
                        <Send className="h-4 w-4 text-white" />
                      </Button>
                    </div>
                    <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
                      {["Termination clause?", "Is there an indemnity cap?", "Payment terms?"].map((suggestion, i) => (
                        <button 
                          key={i}
                          onClick={() => { setQuery(suggestion); }}
                          className="text-xs whitespace-nowrap px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          )}
        </div>
      </main>
    </div>
  );
}
