export type RenderInput = {
    layout: React.ComponentType<any>;
    slots?: Record<string, React.ReactNode>;
    props?: Record<string, any>;
  };
  
  export interface TemplateEngine {
    render(input: RenderInput): React.ReactElement;
  }  