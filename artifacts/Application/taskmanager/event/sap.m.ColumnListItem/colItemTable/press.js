// Replace yourField with FieldName
const context = oEvent.oSource.getBindingContext();

// Get entire model
const data = context.getObject();

modelSimpleForm1.setData(data);

App.to(Page2);