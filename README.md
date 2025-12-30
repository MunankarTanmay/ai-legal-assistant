# AI-Powered Legal Document Summarizer

A sophisticated full-stack application that leverages LangChain, NLP, and AI to automatically summarize legal documents and provide intelligent Q&A capabilities through Retrieval-Augmented Generation (RAG).

## 🎯 Features

- **📄 Intelligent PDF Processing**: Automatically extract and analyze text from legal PDFs
- **📋 Automatic Summarization**: Generate concise summaries highlighting key clauses, termination conditions, and liabilities
- **🤖 RAG Chat Interface**: Ask natural language questions about document content—answers are grounded strictly in the document, not hallucinated
- **⚖️ Risk Analysis**: Identify potential legal risks and unfavorable clauses
- **🎨 Professional UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **💾 Local Vector Storage**: FAISS-based vector store for fast document retrieval

## 🛠 Tech Stack

### Frontend
- **React 19** - Modern UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **Wouter** - Lightweight routing

### Backend (Python)
- **Streamlit** - Web application framework
- **LangChain** - LLM orchestration
- **OpenAI** - GPT-4 Turbo for embeddings and generation
- **FAISS** - Vector similarity search
- **PyPDF2** - PDF text extraction

## 📦 Installation & Setup

### Frontend (React)

```bash
# Install dependencies
npm install

# Start development server
npm run dev:client

# Build for production
npm run build
```

The frontend will be available at `http://localhost:5000`

### Backend (Python/Streamlit)

1. **Copy the Python files to your local machine:**
   - `app.py` - Main Streamlit application
   - `project_requirements.txt` - Python dependencies

2. **Install Python dependencies:**
   ```bash
   pip install -r project_requirements.txt
   ```

3. **Set your OpenAI API key:**
   ```bash
   export OPENAI_API_KEY='your-api-key-here'
   ```
   Or create a `.env` file:
   ```
   OPENAI_API_KEY=your-api-key-here
   ```

4. **Run the Streamlit app:**
   ```bash
   streamlit run app.py
   ```

The Streamlit interface will open at `http://localhost:8501`

## 🚀 Usage

### Uploading Documents

1. Click **"Upload New PDF"** in the sidebar
2. Select one or multiple legal PDF files
3. Click **"Process Documents"** to extract and index the content
4. The system will:
   - Extract text from all pages using PyPDF2
   - Split text into semantic chunks (1000 tokens, 200 token overlap)
   - Generate embeddings using OpenAI
   - Store vectors in a local FAISS index

### Generating Summaries

1. Navigate to the **"Executive Summary"** tab
2. Click **"Generate Summary"** to create a concise overview
3. The summary includes:
   - Document type and parties
   - Contract value and term
   - Key clauses and obligations
   - Critical attention items and risks

### Asking Questions (RAG)

1. Use the **"Chat with Document"** panel (right side)
2. Ask questions like:
   - "What is the termination clause?"
   - "What are the liability limitations?"
   - "What payment terms are specified?"
   - "Who are the signatories?"
3. The AI searches the document vector store for relevant context and generates answers **strictly based on the document content**

## 📄 Project Structure

```
.
├── client/                    # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   └── legal-summarizer.tsx  # Main application page
│   │   ├── components/               # Reusable UI components
│   │   ├── App.tsx                  # Router setup
│   │   └── index.css               # Tailwind + design tokens
│   └── index.html
├── app.py                     # Streamlit backend application
├── project_requirements.txt    # Python dependencies
└── README.md                  # This file
```

## 🎨 Design Philosophy

The application uses a **professional "LegalTech" aesthetic**:
- **Typography**: Libre Baskerville (serif) for headers, Inter (sans) for body
- **Color Palette**: Navy blue primary, clean whites, trustworthy greens for confirmations
- **Layout**: Split-view design for simultaneous summary review and Q&A interaction
- **Interactions**: Smooth animations, clear visual hierarchy, accessible color contrasts

## 🔐 Security Notes

- All API keys are stored securely via environment variables (never hardcoded)
- Vector indexes are stored locally; no data is sent to external databases
- LangChain prevents prompt injection attacks through parameterized queries
- OpenAI API calls are made securely with proper authentication

## 📝 Example Workflow

1. **Upload** a service agreement PDF
2. **System processes**: Text extraction → Chunking → Embedding → FAISS indexing
3. **View Summary**: See key terms, payment, termination, and liability clauses
4. **Ask Questions**: 
   - User: "What is the renewal policy?"
   - AI (from document): "Automatic renewal for 12 months unless terminated with 90 days notice."
5. **Export** the summary for contract review

## 🚨 Limitations & Future Enhancements

### Current Limitations
- Supports PDF format only (future: DOCX, Word, scanning)
- OpenAI API requires valid credentials
- Large documents may incur higher API costs

### Future Enhancements
- Multi-language support (translate documents before processing)
- Clause extraction and comparison across multiple contracts
- Integration with legal databases for precedent analysis
- Export summaries to PDF/Word
- Custom model fine-tuning for specialized legal domains
- Batch processing for multiple documents
- Integration with e-signature platforms

## 🤝 Contributing

For improvements or bug fixes, please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## 📄 License

MIT License - See LICENSE file for details

## 💬 Support

For issues or questions:
1. Check the FAQ section below
2. Review LangChain documentation: https://python.langchain.com
3. Consult OpenAI API docs: https://platform.openai.com/docs
4. Create an issue on GitHub

## ❓ FAQ

**Q: What's the difference between the React frontend and Python backend?**
- The React frontend is a prototype demonstrating the UI/UX design
- The Python Streamlit backend is the actual working application with real LLM integration

**Q: Can I use a different LLM instead of OpenAI?**
- Yes! LangChain supports Anthropic Claude, Cohere, and other models. Update the `ChatOpenAI` import and model parameters in `app.py`

**Q: How much does this cost to run?**
- Costs vary based on document size and API usage. Typical costs: $0.01-0.10 per document (embeddings + generation)

**Q: Is there a maximum file size?**
- Large PDFs (>100MB) may hit token limits. Consider splitting into multiple documents

**Q: Can I deploy this?**
- Yes! Deploy the frontend to Vercel/Netlify and the backend to Heroku/AWS/GCP with proper environment variable configuration

---

**Built with ❤️ for legal professionals and developers**
