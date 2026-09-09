class Api::V1::ProjectsController < ApplicationController
  before_action :set_project, only: %i[ show update destroy ]
  rescue_from ActiveRecord::RecordNotFound, with: :not_found

  # GET /projects
  def index
    render json: Project.all
  end

  # GET /projects/1
  def show
    render json: @project
  end

  # POST /projects
  def create
    @project = Project.new(project_params)

    if @project.save
      render json: @project, status: :created
    else
      render json: @project.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /projects/1
  def update
    if @project.update(project_params)
      render json: @project
    else
      render json: @project.errors, status: :unprocessable_content
    end
  end

  # DELETE /projects/1
  def destroy
    @project.destroy!
    head :no_content
  end

  private
    def set_project
      @project = Project.find(params[:id])
    end

    def not_found
      render json: { error: "Not found" }, status: :not_found
    end

    def project_params
      params.require(:project).permit(:name, :description)
    end
end
