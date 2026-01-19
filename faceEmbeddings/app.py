# app.py (Fixed)
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import base64
import cv2
import numpy as np
import time
from insightface.app import FaceAnalysis

app = FastAPI()

# Initialize InsightFace
face_app = FaceAnalysis(
    name="buffalo_l",  # model
    providers=["CUDAExecutionProvider", "CPUExecutionProvider"]  # GPU + CPU fallback
)
face_app.prepare(ctx_id=0, det_size=(640, 640))  # ctx_id=0 means first GPU, -1 for CPU


# Pydantic model for request
class GenerateEmbeddingsRequest(BaseModel):
    student_id: str
    student_name: str
    images: List[str]  # base64 strings


def calculate_average_embedding(embeddings_list):
    """Calculate average embedding from a list of embeddings"""
    if not embeddings_list:
        return None
    
    # Convert list of lists to numpy array
    embeddings_array = np.array(embeddings_list)
    
    # Calculate mean along axis 0
    avg_embedding = np.mean(embeddings_array, axis=0)
    
    return avg_embedding.tolist()


@app.post("/generate-embeddings")
async def generate_embeddings(payload: GenerateEmbeddingsRequest):
    start_time = time.time()
    all_embeddings = []
    face_detected_count = 0
    total_faces_detected = 0
    
    try:
        for idx, img_str in enumerate(payload.images):
            # Decode base64 image
            try:
                # Remove data URL prefix if present
                if img_str.startswith('data:'):
                    img_str = img_str.split(',')[1]
                
                img_data = base64.b64decode(img_str)
                np_arr = np.frombuffer(img_data, np.uint8)
                img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
            except Exception as e:
                return {
                    "success": False, 
                    "message": f"Failed to decode image {idx + 1}", 
                    "details": str(e)
                }

            if img is None:
                return {
                    "success": False, 
                    "message": f"Invalid image data in image {idx + 1}"
                }

            # Analyze face(s)
            faces = face_app.get(img)
            if len(faces) == 0:
                print(f"  Image {idx + 1}: No face detected")
                # Don't add embedding for this image
            else:
                print(f"  Image {idx + 1}: {len(faces)} face(s) detected")
                total_faces_detected += len(faces)
                
                # Take the first detected face (most confident)
                face = faces[0]
                all_embeddings.append(face.embedding.tolist())
                face_detected_count += 1

        # Check if we got at least 3 valid embeddings
        if len(all_embeddings) < 3:
            return {
                "success": False,
                "message": f"Only {len(all_embeddings)} valid faces detected (minimum 3 required)",
                "valid_faces": len(all_embeddings),
                "total_images": len(payload.images),
                "face_detected_count": face_detected_count
            }

        # Calculate average embedding from all valid embeddings
        average_embedding = calculate_average_embedding(all_embeddings)
        
        if average_embedding is None:
            return {
                "success": False,
                "message": "Failed to calculate average embedding"
            }

        processing_time = round(time.time() - start_time, 3)

        return {
            "success": True,
            "embeddings": average_embedding,  # Single 512D array
            "face_detected": True,
            "confidence": 0.95,  # You can calculate actual confidence if needed
            "processing_time": processing_time,
            "embedding_dimension": len(average_embedding),
            "images_processed": len(payload.images),
            "valid_embeddings_count": len(all_embeddings),
            "total_faces_detected": total_faces_detected,
            "message": f"Successfully generated embeddings from {len(all_embeddings)} images"
        }

    except Exception as e:
        print(f"Error in generate_embeddings: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# Health check endpoint
@app.get("/health")
async def health_check():
    return {
        "success": True,
        "message": "Face Recognition API is running",
        "model": "buffalo_l",
        "embedding_dimension": 512
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)