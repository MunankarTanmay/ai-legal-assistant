import streamlit as st
import os
from PyPDF2 import PdfReader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_openai import ChatOpenAI
from langchain.chains.question_answering import load_qa_chain
from langchain.prompts import PromptTemplate
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Streamlit page
st.set_page_config(page_title="AI Legal Summarizer", layout="wide")
st.header("AI-Powered Legal Document Summarizer ⚖️")

# Sidebar for file upload
with st.sidebar:
    st.title("Document Upload")
    pdf_docs = st.file_uploader("Upload your Legal PDF", accept_multiple_files=True)
    if st.button("Process Documents"):
        with st.spinner("Processing..."):
            # 1. Text Extraction
            raw_text = ""
            for pdf in pdf_docs:
                pdf_reader = PdfReader(pdf)
                for page in pdf_reader.pages:
                    raw_text += page.extract_text()
            
            # 2. Text Splitting
            text_splitter = RecursiveCharacterTextSplitter(
                chunk_size=1000,
                chunk_overlap=200,
                length_function=len
            )
            chunks = text_splitter.split_text(raw_text)
            
            # 3. Vector Store Creation
            embeddings = OpenAIEmbeddings()
            vector_store = FAISS.from_texts(chunks, embedding=embeddings)
            vector_store.save_local("faiss_index")
            
            st.success("Done! You can now ask questions.")

# Main Interface
col1, col2 = st.columns([1, 1])

with col1:
    st.subheader("Document Summary")
    if st.button("Generate Summary"):
        # Simple summary logic (placeholder for more complex chain)
        model = ChatOpenAI(model="gpt-4-turbo", temperature=0.3)
        prompt_template = """
        Write a concise summary of the following legal text, highlighting key clauses, termination conditions, and liabilities.
        Context:
        {context}
        """
        prompt = PromptTemplate(template=prompt_template, input_variables=["context"])
        # In a real app, we'd pass the full text or significant chunks here
        st.info("Summary generation requires the processed text context.")

with col2:
    st.subheader("Chat with Document (RAG)")
    user_question = st.text_input("Ask a question about the document:")
    
    if user_question:
        embeddings = OpenAIEmbeddings()
        new_db = FAISS.load_local("faiss_index", embeddings, allow_dangerous_deserialization=True)
        docs = new_db.similarity_search(user_question)
        
        chain = load_qa_chain(ChatOpenAI(model="gpt-4-turbo", temperature=0), chain_type="stuff")
        response = chain({"input_documents": docs, "question": user_question}, return_only_outputs=True)
        
        st.write("Reply: ", response["output_text"])
