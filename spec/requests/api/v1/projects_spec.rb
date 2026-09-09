require 'rails_helper'

RSpec.describe "Api::V1::Projects", type: :request do
  let(:valid_attributes) { { name: "Test Project", description: "Test description" } }
  let(:invalid_attributes) { { name: nil } }

  describe "GET /api/v1/projects" do
    it "returns all projects" do
      Project.create!(valid_attributes)
      get "/api/v1/projects"
      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body).length).to eq(Project.count)
    end
  end

  describe "GET /api/v1/projects/:id" do
    let(:project) { Project.create!(valid_attributes) }

    it "returns the project" do
      get "/api/v1/projects/#{project.id}"
      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body)["id"]).to eq(project.id)
    end

    it "returns 404 for missing project" do
      get "/api/v1/projects/99999"
      expect(response).to have_http_status(:not_found)
    end
  end

  describe "POST /api/v1/projects" do
    it "creates a project with valid attributes" do
      expect {
        post "/api/v1/projects", params: { project: valid_attributes }
      }.to change(Project, :count).by(1)
      expect(response).to have_http_status(:created)
      expect(JSON.parse(response.body)["name"]).to eq("Test Project")
    end

    it "returns errors with invalid attributes" do
      post "/api/v1/projects", params: { project: invalid_attributes }
      expect(response).to have_http_status(:unprocessable_content)
      expect(JSON.parse(response.body)).to have_key("name")
    end
  end

  describe "PATCH /api/v1/projects/:id" do
    let(:project) { Project.create!(valid_attributes) }

    it "updates the project" do
      patch "/api/v1/projects/#{project.id}", params: { project: { name: "Updated Name" } }
      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body)["name"]).to eq("Updated Name")
    end

    it "returns errors with invalid attributes" do
      patch "/api/v1/projects/#{project.id}", params: { project: invalid_attributes }
      expect(response).to have_http_status(:unprocessable_content)
    end
  end

  describe "DELETE /api/v1/projects/:id" do
    let(:project) { Project.create!(valid_attributes) }

    it "deletes the project and its tasks" do
      Task.create!(title: "Child Task", project: project)
      expect {
        delete "/api/v1/projects/#{project.id}"
      }.to change(Project, :count).by(-1).and change(Task, :count).by(-1)
      expect(response).to have_http_status(:no_content)
    end
  end
end
